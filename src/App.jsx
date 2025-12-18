import { useState } from 'react'
import { MathJaxContext, MathJax } from 'better-react-mathjax'

const defaultLatex = `\\begin{align}
\\nabla \\times \\vec{\\mathbf{B}} -\\, \\frac1c\\, \\frac{\\partial\\vec{\\mathbf{E}}}{\\partial t} & = \\frac{4\\pi}{c}\\vec{\\mathbf{j}} \\\\
\\nabla \\cdot \\vec{\\mathbf{E}} & = 4 \\pi \\rho \\\\
\\nabla \\times \\vec{\\mathbf{E}}\\, +\\, \\frac1c\\, \\frac{\\partial\\vec{\\mathbf{B}}}{\\partial t} & = \\vec{\\mathbf{0}} \\\\
\\nabla \\cdot \\vec{\\mathbf{B}} & = 0
\\end{align}`

const examples = [
  {
    name: 'Maxwell\'s Equations',
    latex: defaultLatex
  },
  {
    name: 'Quadratic Formula',
    latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'
  },
  {
    name: 'Einstein\'s Field Equation',
    latex: 'R_{\\mu\\nu} - \\frac{1}{2}g_{\\mu\\nu}R + g_{\\mu\\nu}\\Lambda = \\frac{8\\pi G}{c^4}T_{\\mu\\nu}'
  },
  {
    name: 'Schrödinger Equation',
    latex: 'i\\hbar\\frac{\\partial}{\\partial t}\\Psi(\\mathbf{r},t) = \\hat{H}\\Psi(\\mathbf{r},t)'
  },
  {
    name: 'Integral Example',
    latex: '\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}'
  },
  {
    name: 'Matrix',
    latex: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}'
  }
]

function App() {
  const [latex, setLatex] = useState(defaultLatex)
  const [displayMode, setDisplayMode] = useState(true)

  const config = {
    loader: { load: ['input/tex', 'output/chtml'] },
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']]
    }
  }

  return (
    <MathJaxContext config={config}>
      <div className="min-h-screen bg-base-200">
        {/* Header */}
        <div className="navbar shadow-lg">
          <div className="flex-1">
            <div className="flex items-center gap-2 ml-4">
              <img src="/mogujax.png" alt="MoguJax Logo" className="logo" />
              <h1 className="text-2xl font-bold">MoguJax</h1>
            </div>
          </div>
          <div className="flex-none">
            <div className="form-control">
              <label className="label cursor-pointer gap-2">
                <span className="label-text">Display Mode</span>
                <input
                  type="checkbox"
                  className="toggle"
                  checked={displayMode}
                  onChange={(e) => setDisplayMode(e.target.checked)}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="container mx-auto p-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Left Panel - Editor */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">LaTeX Input</h2>

                {/* Examples Dropdown */}
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text">Examples</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    onChange={(e) => {
                      const example = examples[e.target.value]
                      if (example) setLatex(example.latex)
                    }}
                    defaultValue=""
                  >
                    <option value="" disabled>Select an example</option>
                    {examples.map((example, index) => (
                      <option key={index} value={index}>
                        {example.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* LaTeX Input Textarea */}
                <div className="form-control w-full mt-4">
                  <label className="label">
                    <span className="label-text">Enter your LaTeX code</span>
                  </label>
                  <textarea
                    className="textarea textarea-bordered h-96 font-mono text-sm"
                    value={latex}
                    onChange={(e) => setLatex(e.target.value)}
                    placeholder="Enter LaTeX code here..."
                  />
                </div>
              </div>
            </div>

            {/* Right Panel - Preview */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">Preview</h2>
                <div className="divider"></div>
                <div className={`p-6 bg-white rounded-lg min-h-96 overflow-auto ${displayMode ? 'text-center' : ''}`}>
                  {latex.trim() ? (
                    <MathJax dynamic hideUntilTypeset="first">
                      {displayMode ? `$$${latex}$$` : `$${latex}$`}
                    </MathJax>
                  ) : (
                    <div className="text-center text-gray-400 mt-20">
                      Preview will appear here...
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MathJaxContext>
  )
}

export default App
