# Linear Algebra Lab

An interactive linear algebra course in plain HTML, CSS and JavaScript (no build step, no API keys). Math is typeset by MathJax 3 from cdnjs.

- **16 lessons** in the chapter order of Friedberg, Insel & Spence, *Linear Algebra* (Chapters 1–6): vectors and fields, vector spaces, subspaces, span, independence, bases and dimension, linear maps, matrices of linear maps, invertibility and change of basis, row operations and rank, systems, determinants, eigenvalues and diagonalization (with Markov chains), inner products and Gram–Schmidt, least squares, and the spectral theorem and SVD. Each lesson has goals, key ideas, a worked example, practice problems with hidden solutions and a quick-check quiz. Answering every quiz question correctly marks a lesson complete; progress is saved in the browser.
- **Transformation explorer:** set a 2×2 matrix with sliders or presets and watch the grid, unit square and unit circle move. Shows det (area factor), trace, eigenvalues with eigenvector lines, rank, and a draggable vector x with Ax.
- **Matrix workbench:** exact fraction arithmetic with every row operation shown. RREF, rank and bases of the column, row and null spaces, determinant (cofactors and row reduction), inverse, solve Ax = b (parametric form), least squares, eigenvalues with multiplicities and diagonalization, Gram–Schmidt, SVD (decimal), A·B, A+B and transpose. Lesson buttons load examples into it.

Files: `index.html` (page and styles), `content.js` (lesson text), `linalg.js` (exact-arithmetic engine, also usable from Node), `app.js` (interactivity).

Link a lesson directly with its hash, e.g. `/mathlab/linear-algebra/#m13` for eigenvalues.

Created by Rajib Belbase. Reference: Stephen H. Friedberg, Arnold J. Insel and Lawrence E. Spence, *Linear Algebra* (Pearson). The lessons follow its topic order; explanations, examples and exercises are original to this lab.
