import { asset } from "@/lib/site";

const tools = [
  {
    name: "Python",
    path: "/?skill=Python#skills",
    icon: (
      <>
        <path
          fill="#3986ba"
          d="M23 2C12 2 12 6 12 8v5h12v2H8c-4 0-7 3-7 11s4 10 7 10h3v-6c0-4 3-7 7-7h12c4 0 6-2 6-6V9c0-4-3-7-13-7Z"
        />
        <circle cx="18" cy="8" r="2" fill="white" />
        <path
          fill="#ffd34a"
          transform="rotate(180 24 24)"
          d="M23 2C12 2 12 6 12 8v5h12v2H8c-4 0-7 3-7 11s4 10 7 10h3v-6c0-4 3-7 7-7h12c4 0 6-2 6-6V9c0-4-3-7-13-7Z"
        />
        <circle cx="30" cy="40" r="2" fill="white" />
      </>
    ),
  },
  {
    name: "PyTorch",
    path: "/work/fake-news-detection/",
    icon: (
      <>
        <path d="M24 2L10 16a18 18 0 1 0 26 1" strokeWidth="5" fill="none" stroke="#ff522e" />
        <circle cx="31" cy="10" r="3.6" fill="#ff522e" />
      </>
    ),
  },
  {
    name: "React",
    path: "/?skill=React#skills",
    icon: (
      <>
        <circle cx="24" cy="24" r="4.4" fill="#5ddcfa" />
        {[0, 60, 120].map((a) => (
          <ellipse
            key={a}
            transform={"rotate(" + a + " 24 24)"}
            cx="24"
            cy="24"
            rx="23"
            ry="9"
            fill="none"
            stroke="#5ddcfa"
            strokeWidth="2.1"
          />
        ))}
      </>
    ),
  },
  {
    name: "FastAPI",
    path: "/?skill=FastAPI#skills",
    icon: (
      <>
        <circle cx="24" cy="24" r="22" fill="#009688" />
        <path fill="white" d="m27 5-16 22h11l-2 16 17-23H26Z" />
      </>
    ),
  },
  {
    name: "pandas",
    path: "/work/appointment-attendance/",
    icon: (
      <>
        <path
          stroke="#c2a9ff"
          strokeWidth="5.7"
          d="M8 8v32m11-38v12m0 11v12M29 11v12m0 11v12m11-38v32"
        />
        <path stroke="#ffcf0b" strokeWidth="5.7" d="M19 17V22" />
        <path stroke="#fa40a4" strokeWidth="5.7" d="M29 26V31" />
      </>
    ),
  },
  {
    name: "Streamlit",
    path: "/work/zippto-night-owl/",
    icon: (
      <>
        <path fill="#ffae52" d="M9 33 22 9q2-3 4 0l13 24Z" />
        <path fill="#fe5253" d="M1 15q-1-3 2-2l34 19-2 5H11q-2 0-3-3Z" />
        <path fill="#ff823d" d="M47 15q1-3-2-2L10 34q-2 3 3 3h24q2 0 3-3Z" />
      </>
    ),
  },
  {
    name: "Git",
    path: "/dashboard/",
    icon: (
      <>
        <rect
          width="33"
          height="33"
          x="7.5"
          y="7.5"
          rx="3"
          transform="rotate(45 24 24)"
          fill="#f25638"
        />
        <path d="m15 10 18 18m-10-10v16" stroke="#fff" strokeWidth="3" />
        {[
          [23, 18],
          [23, 34],
          [33, 28],
        ].map(([x, y]) => (
          <circle key={y} fill="#fff" cx={x} cy={y} r="3.5" />
        ))}
      </>
    ),
  },
  {
    name: "SQL",
    path: "/?skill=SQL#skills",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="4">
        <ellipse cx="24" cy="10" rx="17" ry="7" />
        <path d="M7 10v28a17 7 0 0 0 34 0V10M7 24a17 7 0 0 0 34 0" />
      </g>
    ),
  },
  {
    name: "Plotly",
    path: "/work/rural-healthcare/",
    icon: (
      <path
        stroke="currentColor"
        strokeWidth="6"
        d="M6 43V28m12 15V19m12 24V10m12 33V23M6 21v-6m12-3V6m24 10v-6"
      />
    ),
  },
  {
    name: "DuckDB",
    path: "/work/zippto-night-owl/",
    icon: (
      <>
        <circle cx="18" cy="24" r="17" fill="currentColor" />
        <rect x="37" y="19" width="11" height="10" rx="4" fill="currentColor" />
      </>
    ),
  },
  {
    name: "NumPy",
    path: "/work/ocr-studio/",
    icon: (
      <path
        fill="currentColor"
        d="M24 1 45 12 24 23 3 12zM2 15l20 11v21L2 36zM46 15 26 26v21l20-11Z"
      />
    ),
  },
  {
    name: "Docker",
    path: "/work/fake-news-detection/",
    icon: (
      <path
        fill="currentColor"
        d="M1 24h33q4 0 5-2-4-3-2-10 5 2 6 7h5q-1 6-7 7Q37 42 18 42 3 42 1 24M4 17h6v6H4zm7 0h6v6h-6zm7 0h6v6h-6zm7 0h6v6h-6zM11 10h6v6h-6zm7 0h6v6h-6zm0-7h6v6h-6z"
      />
    ),
  },
];
export function ToolStrip() {
  return (
    <section aria-labelledby="tool-heading" className="stack-icons">
      <h2 id="tool-heading">Tools I work with</h2>
      <ul>
        {tools.map((tool) => (
          <li key={tool.name}>
            <a href={asset(tool.path)} aria-label={"Explore my work with " + tool.name}>
              <svg aria-hidden="true" viewBox="0 0 48 48">
                {tool.icon}
              </svg>
              <span aria-hidden="true">{tool.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
