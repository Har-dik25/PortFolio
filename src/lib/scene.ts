export type Point = [number, number, number];
type Color = [number, number, number];
type Face = { vertices: Point[]; color: Color };
export type Camera = { angle: number; pitch: number; zoom: number };

export function project([u, v, height]: Point, { angle, pitch, zoom }: Camera): Point {
  const x = u - 0.5,
    z = v - 0.5;
  const side = x * Math.cos(angle) - z * Math.sin(angle);
  const depth = x * Math.sin(angle) + z * Math.cos(angle);
  return [
    (0.5 + side * 0.65 * zoom) * 900,
    (0.62 + (depth * pitch - height * 0.38) * zoom) * 510,
    depth + 0.35 * height,
  ];
}

export function landscape(rows: (number | string)[][], x: number, z: number) {
  const n = 38;
  function density(u: number, v: number) {
    return rows.reduce<number>(
      (total, row) =>
        total + Math.exp(-((Number(row[x]) - 100 * u) ** 2 + (Number(row[z]) - 100 * v) ** 2) / 72),
      0,
    );
  }
  const values = Array.from({ length: n + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => density(i / n, j / n)),
  );
  const peak = Math.max(...values.flat());
  const points = values.map((series, i) => series.map((d, j): Point => [i / n, j / n, d / peak]));
  const faces: Face[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const h = points[i][j][2];
      faces.push({
        vertices: [points[i][j], points[i + 1][j], points[i + 1][j + 1], points[i][j + 1]],
        color: [0.84 - h * 0.54, 0.92 - h * 0.4, 1],
      });
    }
  return { faces, point: (u: number, v: number): Point => [u, v, density(u, v) / peak] };
}

export function rankingBars(values: number[][]) {
  const faces: Face[] = [];
  const colors: Color[] = [
    [0.26, 0.51, 0.89],
    [0.26, 0.69, 0.63],
    [0.6, 0.49, 0.93],
  ];
  values.forEach((list, i) =>
    list.forEach((h, j) => {
      const x = (j + 0.5) / 6,
        z = (i + 0.5) / 3,
        w = 0.06,
        l = 0.11;
      const corners = [
        [x - w, z - l],
        [x + w, z - l],
        [x + w, z + l],
        [x - w, z + l],
      ];
      const bottom = corners.map(([u, v]): Point => [u, v, 0]);
      const top = corners.map(([u, v]): Point => [u, v, Math.max(0.012, h * 0.76)]);
      for (let k = 0; k < 4; k++) {
        const t = (k + 1) % 4;
        faces.push({
          vertices: [bottom[k], bottom[t], top[t], top[k]],
          color: colors[i].map((c) => c * (k % 2 ? 0.75 : 0.9)) as Color,
        });
      }
      faces.push({ vertices: top, color: colors[i] });
    }),
  );
  return faces;
}

// The same orthographic projection drives the GPU, fallback and HTML data markers.
export function makeRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) {
    const ctx = canvas.getContext("2d")!;
    return {
      dispose() {},
      draw(faces: Face[], camera: Camera) {
        ctx.setTransform(canvas.width / 900, 0, 0, canvas.height / 510, 0, 0);
        ctx.clearRect(0, 0, 900, 510);
        const projected = faces.map((f) => ({
          ...f,
          points: f.vertices.map((v) => project(v, camera)),
        }));
        projected.sort((a, b) => a.points[0][2] - b.points[0][2]);
        ctx.lineWidth = 1.15;
        ctx.strokeStyle = "#265ab6";
        for (const f of projected) {
          ctx.beginPath();
          for (const [x, y] of f.points) ctx.lineTo(x, y);
          ctx.closePath();
          ctx.fillStyle = "rgb(" + f.color.map((c) => Math.round(c * 255)).join(",") + ")";
          ctx.fill();
          ctx.stroke();
        }
      },
    };
  }
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [
      gl.VERTEX_SHADER,
      `#version 300 es
  layout(location=0) in vec3 pos;
  layout(location=1) in vec3 color;
  layout(location=2) in vec2 grid;
  out vec3 tint;
  out vec2 uv;
  void main(){gl_Position=vec4(pos,1.0);tint=color;uv=grid;}`,
    ],
    [
      gl.FRAGMENT_SHADER,
      `#version 300 es
  precision highp float;
  in vec3 tint;
  in vec2 uv;
  out vec4 frag;
  void main(){
   vec2 edge=min(uv,1.0-uv)/max(fwidth(uv),vec2(0.00001));
   float fill=smoothstep(0.0,1.4,min(edge.x,edge.y));
   frag=vec4(mix(vec3(0.10,0.30,0.68),tint,fill),1.0);
  }`,
    ],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error("Shader unavailable");
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error("3D program unavailable");
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (const [i, size, offset] of [
    [0, 3, 0],
    [1, 3, 12],
    [2, 2, 24],
  ]) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, 32, offset);
  }
  return {
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
    draw(faces: Face[], camera: Camera) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const data = new Float32Array(faces.length * 6 * 8);
      let at = 0;
      for (const f of faces) {
        const p = f.vertices.map((v) => project(v, camera));
        for (const i of [0, 1, 2, 0, 2, 3]) {
          data[at++] = p[i][0] / 450 - 1;
          data[at++] = 1 - p[i][1] / 255;
          data[at++] = -p[i][2] * 0.75;
          data.set(f.color, at);
          at += 3;
          data[at++] = Number(i === 1 || i === 2);
          data[at++] = Number(i >= 2);
        }
      }
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, faces.length * 6);
    },
  };
}
