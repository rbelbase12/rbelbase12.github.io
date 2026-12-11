/* Lesson content for the Linear Algebra Lab.
   Topic order follows Friedberg, Insel & Spence, "Linear Algebra" (chapters 1–6);
   explanations, examples and exercises are written for this lab.
   Math is TeX inside \( \) and \[ \], typeset by MathJax.
   try: buttons that load the matrix workbench (op = rref | spaces | det | inv | solve | lsq | eigen | gs | svd | mul | add | tr). */
const R = String.raw;
window.MODULES = [
{
  id: 'm1', part: 'Vector spaces', ref: '§1.1 and Appendix C',
  title: 'Vectors and fields',
  goals: ['Add vectors and multiply them by scalars, by components and by picture', 'Write lines and planes in vector form', 'Know what a field is and work in \\(\\mathbb{Z}_2\\)'],
  concept: R`
<p>A <b>vector in \(\mathbb{R}^n\)</b> is an ordered list \(x=(a_1,\dots,a_n)\) of real numbers. Two operations make everything else in this course work:</p>
\[ x+y=(a_1+b_1,\dots,a_n+b_n), \qquad c\,x=(ca_1,\dots,ca_n). \]
<p>In the plane, \(x+y\) is the diagonal of the parallelogram with sides \(x\) and \(y\), and \(cx\) stretches \(x\) by \(|c|\), flipping it when \(c<0\).</p>
<p><b>Lines and planes.</b> The line through a point \(P\) in direction \(v\neq 0\) is \(\{P+tv : t\in\mathbb{R}\}\). The plane through \(P\) spanned by two non-parallel directions \(u,v\) is \(\{P+su+tv\}\). The line through points \(A\) and \(B\) uses direction \(B-A\).</p>
<p><b>Fields.</b> The scalars need not be real numbers. A <b>field</b> \(F\) is a set with addition and multiplication that behave like the usual ones: both are commutative and associative, multiplication distributes over addition, there are identities \(0\neq 1\), every element has a negative, and every nonzero element has a reciprocal. Examples: \(\mathbb{Q}\), \(\mathbb{R}\), \(\mathbb{C}\), and \(\mathbb{Z}_2=\{0,1\}\) where \(1+1=0\). The integers are <i>not</i> a field (2 has no integer reciprocal).</p>
<p>Throughout the lab, \(F\) stands for any field and \(F^n\) for lists of \(n\) scalars from \(F\).</p>`,
  example: R`
<p><b>Line through two points.</b> Find the line through \(A=(-2,0,1)\) and \(B=(4,5,3)\).</p>
<p>Direction: \(B-A=(6,5,2)\). So the line is \(x=(-2,0,1)+t(6,5,2)\). At \(t=0\) we are at \(A\), at \(t=1\) at \(B\), and at \(t=\tfrac12\) at the midpoint \((1,\tfrac52,2)\).</p>
<p><b>A linear combination as a matrix product.</b> \(3u-2v\) for \(u=(1,-2,4)\), \(v=(3,0,-1)\) is the matrix with columns \(u,v\) times \((3,-2)\). Press the first button below to see it.</p>`,
  try: [{ t: 'Compute 3u − 2v', op: 'mul', A: '1 3\n-2 0\n4 -1', B: '3\n-2' }],
  practice: [
    { q: R`Compute \(3u-2v\) for \(u=(1,-2,4)\) and \(v=(3,0,-1)\).`, s: R`\(3u=(3,-6,12)\), \(2v=(6,0,-2)\), so \(3u-2v=(-3,-6,14)\).` },
    { q: R`Write the line through \((3,-2,4)\) and \((-5,7,1)\).`, s: R`Direction \((-5,7,1)-(3,-2,4)=(-8,9,-3)\). Line: \(x=(3,-2,4)+t(-8,9,-3)\).` },
    { q: R`Write the plane through \(A=(1,0,0)\), \(B=(0,1,0)\), \(C=(0,0,1)\) in vector form.`, s: R`\(x=A+s(B-A)+t(C-A)=(1-s-t,\;s,\;t)\). Every point has coordinates adding to 1, so it is the plane \(x_1+x_2+x_3=1\).` },
    { q: R`In \(\mathbb{Z}_2^3\), compute \((1,1,0)+(0,1,1)\) and \(1\cdot(1,0,1)+1\cdot(1,0,1)\).`, s: R`\((1,0,1)\), because \(1+1=0\) in \(\mathbb{Z}_2\). The second sum is \((0,0,0)\): in \(\mathbb{Z}_2^n\) every vector is its own negative.` }
  ],
  quiz: [
    { q: R`In the field \(\mathbb{Z}_2\), what is \(1+1\)?`, o: ['2', '0', '1', 'Undefined'], a: 1, w: R`\(\mathbb{Z}_2\) is arithmetic mod 2, so \(1+1=0\).` },
    { q: R`Which of these is <i>not</i> a field?`, o: [R`\(\mathbb{Q}\)`, R`\(\mathbb{C}\)`, R`\(\mathbb{Z}\)`, R`\(\mathbb{Z}_2\)`], a: 2, w: R`In \(\mathbb{Z}\), 2 has no multiplicative inverse.` },
    { q: R`The midpoint of the segment from \((2,4)\) to \((6,-2)\) is`, o: ['(4, 1)', '(4, 3)', '(2, -3)', '(8, 2)'], a: 0, w: R`\(A+\tfrac12(B-A)=\tfrac12(A+B)=(4,1)\).` }
  ]
},
{
  id: 'm2', part: 'Vector spaces', ref: '§1.2',
  title: 'Vector spaces',
  goals: ['State the eight vector space axioms', 'Recognise the standard examples: \\(F^n\\), matrices, polynomials, functions', 'Prove simple consequences such as \\(0x=0\\)'],
  concept: R`
<p>A <b>vector space</b> \(V\) over a field \(F\) is a set with an addition \(x+y\in V\) and a scalar multiplication \(ax\in V\) (for \(a\in F\)) such that, for all \(x,y,z\in V\) and \(a,b\in F\):</p>
<ol class="ax">
<li>\(x+y=y+x\)</li><li>\((x+y)+z=x+(y+z)\)</li><li>there is a vector \(0\) with \(x+0=x\)</li><li>each \(x\) has a \(y\) with \(x+y=0\)</li>
<li>\(1x=x\)</li><li>\((ab)x=a(bx)\)</li><li>\(a(x+y)=ax+ay\)</li><li>\((a+b)x=ax+bx\)</li></ol>
<p><b>Standard examples.</b> \(F^n\); the \(m\times n\) matrices \(M_{m\times n}(F)\) with entrywise operations; \(P(F)\), all polynomials, and \(P_n(F)\), polynomials of degree at most \(n\); \(\mathcal{F}(S,F)\), all functions from a set \(S\) to \(F\), added pointwise; sequences of scalars.</p>
<p><b>Consequences of the axioms.</b> Cancellation (\(x+z=y+z\Rightarrow x=y\)); the zero vector and negatives are unique; \(0x=0\); \((-a)x=-(ax)=a(-x)\); \(a0=0\).</p>
<p>To show a set is <i>not</i> a vector space, find one axiom and one concrete choice of vectors and scalars where it fails.</p>`,
  example: R`
<p><b>Proof that \(0x=0\).</b> By axiom 8, \(0x+0x=(0+0)x=0x=0x+0\). Cancelling \(0x\) from both sides leaves \(0x=0\).</p>
<p><b>A set that fails.</b> On \(\mathbb{R}^2\) keep the usual addition but define \(c(a_1,a_2)=(ca_1,0)\). Then \(1\cdot(1,1)=(1,0)\neq(1,1)\), so axiom 5 fails. Every other axiom holds, which shows axiom 5 is really needed.</p>
<p><b>A surprising one that works.</b> Let \(V\) be the positive reals with \(x\oplus y=xy\) and \(c\odot x=x^c\). Its zero vector is \(1\) and the negative of \(x\) is \(1/x\); all eight axioms are laws of exponents.</p>`,
  try: [{ t: 'Add two 2×3 matrices', op: 'add', A: '1 0 -2\n3 4 1', B: '2 5 2\n-3 1 0' }],
  practice: [
    { q: R`Is the set of polynomials of degree <i>exactly</i> 2 a vector space under the usual operations?`, s: R`No. \(x^2\) and \(-x^2+1\) are in the set but their sum \(1\) is not, and the zero polynomial is missing.` },
    { q: R`Show that \((-1)x=-x\) in any vector space.`, s: R`\(x+(-1)x=1x+(-1)x=(1+(-1))x=0x=0\). Negatives are unique, so \((-1)x=-x\).` },
    { q: R`In the positive reals with \(x\oplus y=xy\), \(c\odot x=x^c\), check axiom 7.`, s: R`\(c\odot(x\oplus y)=(xy)^c=x^cy^c=(c\odot x)\oplus(c\odot y)\).` },
    { q: R`What is the zero vector of \(\mathcal{F}(\mathbb{R},\mathbb{R})\)? Of \(M_{2\times 3}(\mathbb{R})\)?`, s: R`The function that is 0 at every point; the \(2\times3\) matrix of zeros.` }
  ],
  quiz: [
    { q: R`With \(c(a_1,a_2)=(ca_1,0)\) on \(\mathbb{R}^2\), which axiom fails?`, o: [R`\(x+y=y+x\)`, R`\(1x=x\)`, R`\((ab)x=a(bx)\)`, 'None fail'], a: 1, w: R`\(1(1,1)=(1,0)\).` },
    { q: R`In the positive reals with \(x\oplus y=xy\), the zero vector is`, o: ['0', '1', 'e', 'There is none'], a: 1, w: R`\(x\oplus 1=x\cdot1=x\).` },
    { q: R`Which statement holds in every vector space?`, o: [R`\(ax=0\) implies \(x=0\)`, R`\(a0=0\)`, R`\(x+x=0\)`, R`\(2x\neq x\)`], a: 1, w: R`\(a0=a(0+0)=a0+a0\); cancel. The others fail (take \(a=0\), or work over \(\mathbb{Z}_2\)).` }
  ]
},
{
  id: 'm3', part: 'Vector spaces', ref: '§1.3',
  title: 'Subspaces',
  goals: ['Use the three-condition subspace test', 'Spot non-subspaces fast', 'Know sums, intersections and direct sums'],
  concept: R`
<p>A subset \(W\) of \(V\) is a <b>subspace</b> if it is a vector space with the same operations. You only need to check three things:</p>
\[ 0\in W,\qquad x,y\in W\Rightarrow x+y\in W,\qquad x\in W,\ c\in F\Rightarrow cx\in W. \]
<p><b>Examples.</b> \(\{0\}\) and \(V\); lines and planes through the origin; the solutions of a homogeneous system \(Ax=0\); symmetric matrices (\(A^t=A\)); matrices with trace 0; diagonal matrices; \(P_n(F)\) inside \(P(F)\); continuous functions inside \(\mathcal{F}(\mathbb{R},\mathbb{R})\).</p>
<p><b>Quick rejections.</b> A set that misses \(0\) (a line not through the origin) or uses an inequality, a product, an absolute value or a square in its rule is usually not a subspace.</p>
<p><b>Building new subspaces.</b> The intersection of subspaces is a subspace. A union usually is not. The <b>sum</b> \(W_1+W_2=\{x+y : x\in W_1,y\in W_2\}\) is the smallest subspace containing both; it is a <b>direct sum</b> \(W_1\oplus W_2\) when also \(W_1\cap W_2=\{0\}\).</p>`,
  example: R`
<p>Let \(W=\{(a_1,a_2,a_3)\in\mathbb{R}^3 : a_1-4a_2-a_3=0\}\).</p>
<p>\((0,0,0)\) satisfies the equation. If \(x,y\in W\), then \((x_1+y_1)-4(x_2+y_2)-(x_3+y_3)=0+0=0\). If \(x\in W\), then \(cx_1-4cx_2-cx_3=c\cdot0=0\). So \(W\) is a subspace: a plane through the origin. It is the null space of the \(1\times3\) matrix \([1\ \ {-4}\ \ {-1}]\), and the workbench finds two vectors that span it.</p>`,
  try: [{ t: 'Null space of [1 −4 −1]', op: 'spaces', A: '1 -4 -1' }],
  practice: [
    { q: R`Is \(\{(a_1,a_2): a_1\ge 0\}\) a subspace of \(\mathbb{R}^2\)?`, s: R`No. \((1,0)\) is in it but \(-1\cdot(1,0)=(-1,0)\) is not.` },
    { q: R`Is \(\{A\in M_{2\times2}(\mathbb{R}) : \det A=0\}\) a subspace?`, s: R`No. \(\mathrm{diag}(1,0)\) and \(\mathrm{diag}(0,1)\) have determinant 0 but their sum \(I\) has determinant 1.` },
    { q: R`Show the \(n\times n\) matrices with trace 0 form a subspace.`, s: R`\(\mathrm{tr}(0)=0\), \(\mathrm{tr}(A+B)=\mathrm{tr}A+\mathrm{tr}B=0\), \(\mathrm{tr}(cA)=c\,\mathrm{tr}A=0\).` },
    { q: R`Let \(W_1\) be the \(x\)-axis and \(W_2\) the \(y\)-axis in \(\mathbb{R}^2\). Is \(W_1\cup W_2\) a subspace? What is \(W_1+W_2\)?`, s: R`The union is not closed: \((1,0)+(0,1)=(1,1)\) is on neither axis. The sum is all of \(\mathbb{R}^2\), and it is direct: \(\mathbb{R}^2=W_1\oplus W_2\).` }
  ],
  quiz: [
    { q: R`Which is a subspace of \(\mathbb{R}^3\)?`, o: [R`\(x+y+z=1\)`, R`\(x+y+z=0\)`, R`\(xyz=0\)`, R`\(x,y,z\ge0\)`], a: 1, w: R`It contains 0 and is the null space of \([1\ 1\ 1]\). The first misses 0; the others are not closed under addition or under negatives.` },
    { q: R`The intersection of two subspaces is`, o: ['always a subspace', 'never a subspace', 'a subspace only if one contains the other', 'empty'], a: 0, w: 'Each of the three conditions passes to the intersection.' },
    { q: R`\(W_1\oplus W_2\) requires`, o: [R`\(W_1\cup W_2=V\)`, R`\(W_1\cap W_2=\{0\}\)`, R`\(\dim W_1=\dim W_2\)`, R`\(W_1\subseteq W_2\)`], a: 1, w: 'A sum is direct exactly when the pieces share only the zero vector.' }
  ]
},
{
  id: 'm4', part: 'Vector spaces', ref: '§1.4',
  title: 'Linear combinations and span',
  goals: ['Decide whether a vector is a linear combination of others', 'Describe the span of a set', 'Turn span questions into linear systems'],
  concept: R`
<p>A <b>linear combination</b> of \(u_1,\dots,u_k\) is any \(a_1u_1+\dots+a_ku_k\). The <b>span</b> of a set \(S\), written \(\mathrm{span}(S)\), is the set of all its linear combinations (and \(\mathrm{span}(\varnothing)=\{0\}\)).</p>
<div class="thm"><b>Theorem.</b> \(\mathrm{span}(S)\) is a subspace, and it is the smallest subspace that contains \(S\).</div>
<p>We say \(S\) <b>generates</b> (or spans) \(V\) if \(\mathrm{span}(S)=V\).</p>
<p><b>The key computation.</b> In \(F^n\), "is \(v\) in \(\mathrm{span}\{u_1,\dots,u_k\}\)?" is the same question as "does \(Ax=v\) have a solution?", where \(A\) has columns \(u_1,\dots,u_k\). Row reduce the augmented matrix \([A\mid v]\): a row \([0\ \cdots\ 0\mid c]\) with \(c\neq0\) means no; otherwise the solution gives the coefficients.</p>
<p>The same idea works in other spaces once you pick coordinates: a polynomial \(a+bx+cx^2\) is the list \((a,b,c)\).</p>`,
  example: R`
<p>Is \(v=(3,1,4)\) in the span of \(u_1=(1,0,1)\), \(u_2=(1,1,2)\), \(u_3=(0,1,1)\)?</p>
<p>Solve \(a u_1+bu_2+cu_3=v\). Row reducing \([u_1\ u_2\ u_3\mid v]\) gives one free variable, and the system is consistent. With \(c=0\): \(a+b=3\), \(b=1\), so \(v=2u_1+u_2\). Check: \(2(1,0,1)+(1,1,2)=(3,1,4)\).</p>
<p>Why a free variable? \(u_3=u_2-u_1\), so the three vectors only span a plane, the plane \(-x_1-x_2+x_3=0\). The vector \((1,2,4)\) is not on it (\(-1-2+4\neq0\)), so it is not in the span.</p>`,
  try: [{ t: 'Is (3,1,4) in the span?', op: 'solve', A: '1 1 0\n0 1 1\n1 2 1', B: '3\n1\n4' }, { t: 'Is (1,2,4) in the span?', op: 'solve', A: '1 1 0\n0 1 1\n1 2 1', B: '1\n2\n4' }],
  practice: [
    { q: R`Does \(\{(1,1),(1,-1)\}\) span \(\mathbb{R}^2\)?`, s: R`Yes: \((x,y)=\tfrac{x+y}{2}(1,1)+\tfrac{x-y}{2}(1,-1)\).` },
    { q: R`Is \(2x^2+3x-1\) in \(\mathrm{span}\{x^2+1,\ x-1\}\)?`, s: R`\(a(x^2+1)+b(x-1)=ax^2+bx+(a-b)\). Matching: \(a=2\), \(b=3\), \(a-b=-1\). It works: \(2(x^2+1)+3(x-1)\).` },
    { q: R`Describe \(\mathrm{span}\{(1,2,3)\}\) and \(\mathrm{span}\{(1,0,0),(0,1,0)\}\) in \(\mathbb{R}^3\).`, s: R`A line through the origin in direction \((1,2,3)\); the \(xy\)-plane \(x_3=0\).` },
    { q: R`Show \(\mathrm{span}\{u,v\}=\mathrm{span}\{u+v,\,u-v\}\) (over \(\mathbb{R}\)).`, s: R`Each of \(u+v,u-v\) is a combination of \(u,v\), and conversely \(u=\tfrac12[(u+v)+(u-v)]\), \(v=\tfrac12[(u+v)-(u-v)]\). Each span contains the other's generators, so they are equal.` }
  ],
  quiz: [
    { q: R`The span of one nonzero vector in \(\mathbb{R}^3\) is`, o: ['a point', 'a line through the origin', 'a plane', R`all of \(\mathbb{R}^3\)`], a: 1, w: R`All multiples \(tv\).` },
    { q: R`\(\mathrm{span}(\varnothing)\) is`, o: [R`\(\varnothing\)`, R`\(\{0\}\)`, R`\(V\)`, 'undefined'], a: 1, w: 'By convention, the smallest subspace, which is {0}.' },
    { q: R`Row reducing \([A\mid v]\) gives a row \([0\ 0\ 0\mid 5]\). Then`, o: [R`\(v\) is in the column span`, R`\(v\) is not in the span of the columns`, R`\(v=0\)`, 'The columns are independent'], a: 1, w: R`That row says \(0=5\): the system is inconsistent.` }
  ]
},
{
  id: 'm5', part: 'Vector spaces', ref: '§1.5',
  title: 'Linear independence',
  goals: ['Test a set for independence by row reduction', 'Find a dependence relation', 'Use the basic facts about independent sets'],
  concept: R`
<p>A set \(\{u_1,\dots,u_k\}\) is <b>linearly dependent</b> if some nontrivial combination is zero: \(a_1u_1+\dots+a_ku_k=0\) with not all \(a_i=0\). Otherwise it is <b>linearly independent</b>: the only way to get \(0\) is with all coefficients 0.</p>
<p><b>Test in \(F^n\).</b> Put the vectors as columns of \(A\) and row reduce. They are independent exactly when every column has a pivot (rank \(=k\)), that is when \(Ax=0\) has only \(x=0\). Each null-space vector is a dependence relation.</p>
<p><b>Facts.</b></p>
<ul><li>Any set containing \(0\) is dependent.</li><li>A subset of an independent set is independent; a superset of a dependent set is dependent.</li><li>A set is dependent iff some vector is a combination of the others.</li><li>If \(S\) is independent and \(v\notin\mathrm{span}(S)\), then \(S\cup\{v\}\) is independent.</li><li>More than \(n\) vectors in \(F^n\) are always dependent.</li></ul>
<p>Independence depends on the field: the same vectors can be independent over \(\mathbb{R}\) and dependent over \(\mathbb{Z}_2\).</p>`,
  example: R`
<p>Are \(u_1=(1,2,-1)\), \(u_2=(0,1,3)\), \(u_3=(2,5,1)\) independent?</p>
<p>Solve \(au_1+bu_2+cu_3=0\): from the first entry \(a=-2c\); the second gives \(-4c+b+5c=0\), so \(b=-c\); the third, \(2c-3c+c=0\), holds for every \(c\). With \(c=1\): \(-2u_1-u_2+u_3=0\), so \(u_3=2u_1+u_2\). The set is <b>dependent</b>.</p>
<p>The workbench shows the same thing: the null space of \([u_1\ u_2\ u_3]\) is spanned by \((-2,-1,1)\).</p>`,
  try: [{ t: 'Null space of [u₁ u₂ u₃]', op: 'spaces', A: '1 0 2\n2 1 5\n-1 3 1' }],
  practice: [
    { q: R`Are \((1,1,0),(1,0,1),(0,1,1)\) independent over \(\mathbb{R}\)? Over \(\mathbb{Z}_2\)?`, s: R`Over \(\mathbb{R}\) yes: the determinant of the matrix with these columns is \(-2\neq0\). Over \(\mathbb{Z}_2\) no: their sum is \((2,2,2)=(0,0,0)\).` },
    { q: R`Are \(1+x,\ 1-x,\ x^2\) independent in \(P_2(\mathbb{R})\)?`, s: R`\(a(1+x)+b(1-x)+cx^2=0\) gives \(a+b=0\), \(a-b=0\), \(c=0\), so \(a=b=c=0\). Independent.` },
    { q: R`Show \(\{\sin t,\cos t\}\) is independent in \(\mathcal{F}(\mathbb{R},\mathbb{R})\).`, s: R`If \(a\sin t+b\cos t=0\) for all \(t\): at \(t=0\), \(b=0\); at \(t=\pi/2\), \(a=0\).` },
    { q: R`For which \(k\) are \((1,k)\) and \((k,4)\) dependent?`, s: R`When \(\det\begin{bmatrix}1&k\\k&4\end{bmatrix}=4-k^2=0\), that is \(k=\pm2\).` }
  ],
  quiz: [
    { q: R`Four vectors in \(\mathbb{R}^3\) are`, o: ['always independent', 'always dependent', 'independent if none is zero', 'independent if no two are parallel'], a: 1, w: 'At most 3 pivots, so at least one free column.' },
    { q: R`If the columns of \(A\) are independent, the null space of \(A\) is`, o: [R`\(\{0\}\)`, 'a line', 'all of the domain', 'empty'], a: 0, w: R`\(Ax=0\) has only the trivial solution.` },
    { q: R`A set containing the zero vector is`, o: ['independent', 'dependent', 'a basis', 'it depends'], a: 1, w: R`\(1\cdot 0=0\) is a nontrivial relation.` }
  ]
},
{
  id: 'm6', part: 'Vector spaces', ref: '§1.6',
  title: 'Bases and dimension',
  goals: ['Find a basis and the dimension of a subspace', 'Apply the replacement theorem and its corollaries', 'Extend an independent set to a basis'],
  concept: R`
<p>A <b>basis</b> of \(V\) is a linearly independent set that spans \(V\). Every vector then has a <i>unique</i> expression \(v=a_1u_1+\dots+a_nu_n\).</p>
<div class="thm"><b>Replacement theorem.</b> If \(G\) spans \(V\) and has \(n\) vectors, and \(L\) is independent with \(m\) vectors, then \(m\le n\), and \(L\) together with some \(n-m\) vectors of \(G\) spans \(V\).</div>
<p>So all bases of \(V\) have the same size, the <b>dimension</b> \(\dim V\).</p>
<p><b>Standard dimensions.</b> \(\dim F^n=n\), \(\dim M_{m\times n}(F)=mn\), \(\dim P_n(F)=n+1\), \(\dim\{0\}=0\); \(P(F)\) is infinite-dimensional.</p>
<p><b>In a space of dimension \(n\):</b> an independent set has at most \(n\) vectors; a spanning set has at least \(n\); \(n\) independent vectors are automatically a basis, and so are \(n\) spanning vectors. Every independent set extends to a basis, and every spanning set contains one.</p>
<p><b>Subspaces.</b> \(\dim W\le\dim V\), with equality only when \(W=V\). For two subspaces, \(\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)\).</p>
<p><b>How to find bases in \(F^n\).</b> The null space: one vector per free variable. The column space: the pivot columns of the <i>original</i> matrix. The row space: the nonzero rows of the reduced echelon form.</p>`,
  example: R`
<p>Find a basis for \(W=\{x\in\mathbb{R}^4: x_1+x_2+x_3+x_4=0\}\).</p>
<p>\(x_2,x_3,x_4\) are free and \(x_1=-x_2-x_3-x_4\), so</p>
\[ x=x_2(-1,1,0,0)+x_3(-1,0,1,0)+x_4(-1,0,0,1). \]
<p>These three vectors span \(W\), and they are independent (look at entries 2 to 4). So they form a basis and \(\dim W=3\).</p>`,
  try: [{ t: 'Basis of x₁+x₂+x₃+x₄=0', op: 'spaces', A: '1 1 1 1' }, { t: 'Bases of all three spaces', op: 'spaces', A: '1 2 0 1\n2 4 1 1\n3 6 1 2' }],
  practice: [
    { q: R`What is the dimension of the space of \(3\times3\) symmetric matrices? Of \(n\times n\) trace-zero matrices?`, s: R`A symmetric \(3\times3\) matrix is fixed by its 6 entries on or above the diagonal, so dimension 6. Trace zero is one linear condition on \(n^2\) entries, so \(n^2-1\).` },
    { q: R`Extend \(\{(1,1,0)\}\) to a basis of \(\mathbb{R}^3\).`, s: R`Add \((0,1,0)\) and \((0,0,1)\): the matrix with columns \((1,1,0),(0,1,0),(0,0,1)\) has determinant 1, so the three are independent, hence a basis.` },
    { q: R`Find bases for the column space and null space of \(\begin{bmatrix}1&2&0&1\\2&4&1&1\\3&6&1&2\end{bmatrix}\).`, s: R`The reduced form has rows \((1,2,0,1)\), \((0,0,1,-1)\), \(0\). Pivots in columns 1 and 3, so the column space has basis \((1,2,3),(0,1,1)\), rank 2. Free \(x_2,x_4\): null space basis \((-2,1,0,0)\), \((-1,0,1,1)\).` },
    { q: R`Two planes through the origin in \(\mathbb{R}^3\) are different. What is the dimension of their intersection?`, s: R`Their sum is bigger than either, so it is \(\mathbb{R}^3\): \(3=2+2-\dim(W_1\cap W_2)\), giving a line, dimension 1.` }
  ],
  quiz: [
    { q: R`\(\dim P_3(\mathbb{R})\) is`, o: ['3', '4', '6', 'infinite'], a: 1, w: R`Basis \(1,x,x^2,x^3\).` },
    { q: R`Three independent vectors in \(\mathbb{R}^3\)`, o: [R`always span \(\mathbb{R}^3\)`, 'might not span', 'must be orthogonal', 'must include a standard basis vector'], a: 0, w: R`\(n\) independent vectors in an \(n\)-dimensional space form a basis.` },
    { q: R`A basis for the column space of \(A\) is given by`, o: ['the pivot columns of the reduced form', 'the pivot columns of A itself', 'the nonzero rows of the reduced form', 'all columns of A'], a: 1, w: 'Row operations change the column space, so take the columns of the original matrix in the pivot positions.' }
  ]
},
{
  id: 'm7', part: 'Linear transformations', ref: '§2.1',
  title: 'Linear maps, null space and range',
  goals: ['Check whether a map is linear', 'Compute null space, range, nullity and rank', 'Use the dimension theorem'],
  concept: R`
<p>A function \(T:V\to W\) is <b>linear</b> if \(T(x+y)=T(x)+T(y)\) and \(T(cx)=cT(x)\). Equivalently \(T(cx+y)=cT(x)+T(y)\). Then \(T(0)=0\) automatically, which is a fast way to reject a map.</p>
<p><b>Examples.</b> Rotations, reflections and projections of the plane; \(x\mapsto Ax\) for a matrix \(A\); differentiation \(D:P_n\to P_{n-1}\); integration; transpose \(A\mapsto A^t\); trace \(A\mapsto\mathrm{tr}A\).</p>
<p>The <b>null space</b> (kernel) \(N(T)=\{x: T(x)=0\}\) and the <b>range</b> \(R(T)=\{T(x)\}\) are subspaces. Their dimensions are the <b>nullity</b> and the <b>rank</b>.</p>
<div class="thm"><b>Dimension theorem.</b> If \(V\) is finite-dimensional, \(\ \mathrm{nullity}(T)+\mathrm{rank}(T)=\dim V.\)</div>
<p><b>Consequences.</b> \(T\) is one-to-one iff \(N(T)=\{0\}\). If \(\dim V=\dim W\), then one-to-one, onto and \(\mathrm{rank}\,T=\dim V\) are all equivalent. A linear map is completely determined by what it does to a basis, and any choice of images gives a linear map.</p>`,
  example: R`
<p>\(T:\mathbb{R}^3\to\mathbb{R}^2\), \(T(a_1,a_2,a_3)=(a_1-a_2,\ 2a_3)\). Its matrix is \(\begin{bmatrix}1&-1&0\\0&0&2\end{bmatrix}\).</p>
<p>\(T(x)=0\) means \(a_1=a_2\) and \(a_3=0\): \(N(T)=\mathrm{span}\{(1,1,0)\}\), nullity 1. The range contains \(T(e_1)=(1,0)\) and \(T(e_3)=(0,2)\), so it is all of \(\mathbb{R}^2\), rank 2. Check: \(1+2=3=\dim\mathbb{R}^3\). \(T\) is onto but not one-to-one.</p>`,
  try: [{ t: 'Null space and range of T', op: 'spaces', A: '1 -1 0\n0 0 2' }],
  practice: [
    { q: R`Is \(T(a,b)=(a+1,b)\) linear? Is \(T(a,b)=(a+b,\ 3a)\)?`, s: R`The first is not: \(T(0,0)=(1,0)\neq0\). The second is: it is \(x\mapsto\begin{bmatrix}1&1\\3&0\end{bmatrix}x\).` },
    { q: R`For differentiation \(D:P_3(\mathbb{R})\to P_3(\mathbb{R})\), find \(N(D)\), \(R(D)\), and check the dimension theorem.`, s: R`\(N(D)\) = constants (nullity 1); \(R(D)=P_2\) (rank 3). \(1+3=4=\dim P_3\).` },
    { q: R`Can a linear map \(\mathbb{R}^5\to\mathbb{R}^3\) be one-to-one? Can one \(\mathbb{R}^3\to\mathbb{R}^5\) be onto?`, s: R`No to both. Rank is at most 3, so nullity \(=5-\mathrm{rank}\ge2\) in the first. In the second, rank \(\le3<5\).` },
    { q: R`Find the rank and nullity of \(\mathrm{tr}:M_{2\times2}(\mathbb{R})\to\mathbb{R}\).`, s: R`It is onto \(\mathbb{R}\) (rank 1), so nullity \(=4-1=3\).` }
  ],
  quiz: [
    { q: 'Which map is linear?', o: [R`\((x,y)\mapsto(xy,x)\)`, R`\((x,y)\mapsto(2x,x-y)\)`, R`\((x,y)\mapsto(x^2,y)\)`, R`\((x,y)\mapsto(|x|,y)\)`], a: 1, w: 'Each output entry is a linear expression with no constant term.' },
    { q: R`\(T:\mathbb{R}^4\to\mathbb{R}^4\) has nullity 0. Then \(T\) is`, o: ['onto', 'not onto', 'the identity', 'zero'], a: 0, w: R`Rank \(=4-0=4\), so the range is all of \(\mathbb{R}^4\).` },
    { q: R`\(T:\mathbb{R}^6\to\mathbb{R}^4\) has rank 4. Its nullity is`, o: ['0', '2', '4', '6'], a: 1, w: R`\(6-4=2\).` }
  ]
},
{
  id: 'm8', part: 'Linear transformations', ref: '§2.2–2.3',
  title: 'Matrices of linear maps',
  goals: ['Build \\([T]_\\beta^\\gamma\\) from ordered bases', 'Use coordinate vectors', 'See why matrix multiplication is composition'],
  concept: R`
<p>An <b>ordered basis</b> \(\beta=\{v_1,\dots,v_n\}\) gives each vector coordinates: if \(x=a_1v_1+\dots+a_nv_n\), then \([x]_\beta=(a_1,\dots,a_n)^t\).</p>
<p>For \(T:V\to W\) with ordered bases \(\beta\) of \(V\) and \(\gamma\) of \(W\), the <b>matrix of \(T\)</b> is</p>
\[ [T]_\beta^\gamma=\Big[\,[T(v_1)]_\gamma\ \ [T(v_2)]_\gamma\ \cdots\ [T(v_n)]_\gamma\,\Big]. \]
<p>Column \(j\) records where the \(j\)-th basis vector goes. Then \([T(x)]_\gamma=[T]_\beta^\gamma[x]_\beta\): applying \(T\) becomes multiplying by a matrix.</p>
<div class="thm"><b>Composition.</b> \([UT]_\alpha^\gamma=[U]_\beta^\gamma\,[T]_\alpha^\beta\). Matrix multiplication is defined exactly so that this holds.</div>
<p>So matrix multiplication is associative (composition is) but not commutative: rotating then reflecting is usually different from reflecting then rotating. For a matrix \(A\), the map \(L_A(x)=Ax\) has standard matrix \(A\).</p>`,
  example: R`
<p>\(D:P_3\to P_2\), differentiation, with \(\beta=\{1,x,x^2,x^3\}\), \(\gamma=\{1,x,x^2\}\). Since \(D(1)=0\), \(D(x)=1\), \(D(x^2)=2x\), \(D(x^3)=3x^2\):</p>
\[ [D]_\beta^\gamma=\begin{bmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\end{bmatrix}. \]
<p>For \(p=2-x+5x^3\), \([p]_\beta=(2,-1,0,5)^t\) and \([D]_\beta^\gamma[p]_\beta=(-1,0,15)^t\), which is \(p'=-1+15x^2\).</p>`,
  try: [{ t: 'Differentiate 2 − x + 5x³', op: 'mul', A: '0 1 0 0\n0 0 2 0\n0 0 0 3', B: '2\n-1\n0\n5' }, { t: 'Reflect after rotating 90°', op: 'mul', A: '0 1\n1 0', B: '0 -1\n1 0' }],
  practice: [
    { q: R`Write the standard matrices of rotation by \(90^\circ\) and reflection across \(y=x\). What does "rotate, then reflect" do?`, s: R`Rotation \(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\), reflection \(\begin{bmatrix}0&1\\1&0\end{bmatrix}\). Reflect·Rotate \(=\begin{bmatrix}1&0\\0&-1\end{bmatrix}\): reflection across the \(x\)-axis.` },
    { q: R`Find the standard matrix of \(T(a,b)=(a+3b,\ 0,\ 2a-4b)\).`, s: R`\(T(e_1)=(1,0,2)\), \(T(e_2)=(3,0,-4)\), so \(\begin{bmatrix}1&3\\0&0\\2&-4\end{bmatrix}\).` },
    { q: R`Show \(AB\neq BA\) for \(A=\begin{bmatrix}1&1\\0&0\end{bmatrix}\), \(B=\begin{bmatrix}1&0\\1&0\end{bmatrix}\).`, s: R`\(AB=\begin{bmatrix}2&0\\0&0\end{bmatrix}\), \(BA=\begin{bmatrix}1&1\\1&1\end{bmatrix}\).` },
    { q: R`For \(T:P_2\to P_2\), \(T(p)=p(x+1)\), find \([T]_\beta\) with \(\beta=\{1,x,x^2\}\).`, s: R`\(T(1)=1\), \(T(x)=1+x\), \(T(x^2)=1+2x+x^2\), so \(\begin{bmatrix}1&1&1\\0&1&2\\0&0&1\end{bmatrix}\).` }
  ],
  quiz: [
    { q: R`\(T:P_2(\mathbb{R})\to M_{2\times2}(\mathbb{R})\). The size of \([T]_\beta^\gamma\) is`, o: ['3 × 4', '4 × 3', '2 × 2', '3 × 3'], a: 1, w: R`Rows \(=\dim W=4\), columns \(=\dim V=3\).` },
    { q: R`Column \(j\) of \([T]_\beta^\gamma\) is`, o: [R`\(T\) of the \(j\)-th standard vector`, R`\([T(v_j)]_\gamma\)`, R`\([v_j]_\gamma\)`, R`row \(j\) transposed`], a: 1, w: 'Coordinates of the image of the j-th basis vector.' },
    { q: R`\([UT]\) equals`, o: [R`\([T][U]\)`, R`\([U][T]\)`, R`\([U]+[T]\)`, R`\([U]^t[T]\)`], a: 1, w: R`\(T\) acts first, so its matrix is on the right.` }
  ]
},
{
  id: 'm9', part: 'Linear transformations', ref: '§2.4–2.5',
  title: 'Invertibility and change of basis',
  goals: ['Decide when maps and matrices are invertible', 'Recognise isomorphic spaces', 'Change coordinates and find \\([T]_{\\beta\'}\\) from \\([T]_\\beta\\)'],
  concept: R`
<p>A linear \(T:V\to W\) is <b>invertible</b> if it has an inverse function; that inverse is automatically linear. With finite dimensions, \(T\) is invertible iff \([T]_\beta^\gamma\) is, and \([T^{-1}]_\gamma^\beta=([T]_\beta^\gamma)^{-1}\).</p>
<p>An invertible linear map is an <b>isomorphism</b>. Two finite-dimensional spaces over \(F\) are isomorphic exactly when they have the same dimension; \(x\mapsto[x]_\beta\) is an isomorphism \(V\to F^n\). That is why computing in \(F^n\) is enough.</p>
<p><b>Change of coordinates.</b> If \(\beta\) and \(\beta'\) are ordered bases, \(Q=[I_V]_{\beta'}^{\beta}\) has as columns the \(\beta'\) vectors written in \(\beta\)-coordinates, and</p>
\[ [x]_\beta=Q[x]_{\beta'},\qquad [T]_{\beta'}=Q^{-1}[T]_\beta\,Q. \]
<p>Matrices \(A\) and \(B=Q^{-1}AQ\) are <b>similar</b>: they describe the same map in different bases, so they share determinant, trace, rank, characteristic polynomial and eigenvalues.</p>`,
  example: R`
<p>Let \(T\) reflect \(\mathbb{R}^2\) across \(y=x\): \([T]=\begin{bmatrix}0&1\\1&0\end{bmatrix}\). Take \(\beta'=\{(1,1),(1,-1)\}\), so \(Q=\begin{bmatrix}1&1\\1&-1\end{bmatrix}\), \(Q^{-1}=\tfrac12\begin{bmatrix}1&1\\1&-1\end{bmatrix}\).</p>
\[ [T]_{\beta'}=Q^{-1}[T]Q=\begin{bmatrix}1&0\\0&-1\end{bmatrix}. \]
<p>That matches the picture: \((1,1)\) lies on the mirror and stays put, \((1,-1)\) is flipped. In the right basis the map is just a sign change.</p>`,
  try: [{ t: 'Inverse of Q', op: 'inv', A: '1 1\n1 -1' }, { t: 'Coordinates of (3,5) in β′', op: 'solve', A: '1 1\n1 -1', B: '3\n5' }],
  practice: [
    { q: R`Is \(P_3(\mathbb{R})\) isomorphic to \(M_{2\times2}(\mathbb{R})\)? To \(\mathbb{R}^3\)?`, s: R`To \(M_{2\times2}\), yes: both have dimension 4. To \(\mathbb{R}^3\), no.` },
    { q: R`Find \([v]_{\beta'}\) for \(v=(3,5)\), \(\beta'=\{(1,1),(1,-1)\}\).`, s: R`\(Q^{-1}v=\tfrac12(8,-2)=(4,-1)\). Check: \(4(1,1)-(1,-1)=(3,5)\).` },
    { q: R`Find the inverse of \(\begin{bmatrix}2&1\\5&3\end{bmatrix}\).`, s: R`The determinant is \(1\), so the inverse is \(\begin{bmatrix}3&-1\\-5&2\end{bmatrix}\).` },
    { q: R`Show similar matrices have the same determinant.`, s: R`\(\det(Q^{-1}AQ)=\det Q^{-1}\det A\det Q=\det A\), since \(\det Q^{-1}\det Q=1\).` }
  ],
  quiz: [
    { q: 'Similar matrices always have the same', o: ['entries', 'determinant', 'columns', 'eigenvectors'], a: 1, w: 'Also the same trace, rank and eigenvalues. Eigenvectors change with the basis.' },
    { q: R`\(V\) and \(W\) are finite-dimensional over \(F\). They are isomorphic iff`, o: ['they have the same elements', 'they have the same dimension', 'one is a subspace of the other', R`both are \(F^n\)`], a: 1, w: 'Map a basis to a basis.' },
    { q: R`The columns of \(Q=[I]_{\beta'}^{\beta}\) are`, o: [R`the \(\beta\) vectors in \(\beta'\)-coordinates`, R`the \(\beta'\) vectors in \(\beta\)-coordinates`, 'standard basis vectors', 'eigenvectors'], a: 1, w: R`\(Q\) turns \(\beta'\)-coordinates into \(\beta\)-coordinates.` }
  ]
},
{
  id: 'm10', part: 'Matrices and systems', ref: '§3.1–3.2',
  title: 'Row operations, rank and inverses',
  goals: ['Perform row operations and know their elementary matrices', 'Compute rank', 'Invert a matrix by row reducing \\([A\\mid I]\\)'],
  concept: R`
<p>The three <b>elementary row operations</b>: swap two rows; multiply a row by a nonzero scalar; add a multiple of one row to another. Each equals multiplying on the left by an <b>elementary matrix</b> (do the operation to \(I\)), and each is undone by another elementary operation, so elementary matrices are invertible.</p>
<p>The <b>rank</b> of \(A\) is the rank of \(L_A\): the dimension of the column space. Row and column operations do not change it, and</p>
<div class="thm">\(\mathrm{rank}(A)=\) number of pivots in the reduced echelon form \(=\dim(\text{column space})=\dim(\text{row space})=\mathrm{rank}(A^t)\).</div>
<p><b>Reduced row echelon form (RREF).</b> Every nonzero row starts with a leading 1 to the right of the one above, each leading 1 is the only nonzero entry in its column, and zero rows are at the bottom. It is unique.</p>
<p><b>Inverses.</b> An \(n\times n\) matrix \(A\) is invertible iff \(\mathrm{rank}A=n\) iff its RREF is \(I\) iff it is a product of elementary matrices. Row reduce \([A\mid I]\): if the left half becomes \(I\), the right half is \(A^{-1}\).</p>`,
  example: R`
<p>Invert \(A=\begin{bmatrix}1&2&0\\0&1&1\\1&0&2\end{bmatrix}\). Row reducing \([A\mid I]\) ends with \(I\) on the left and</p>
\[ A^{-1}=\tfrac14\begin{bmatrix}2&-4&2\\1&2&-1\\-1&2&1\end{bmatrix}. \]
<p>Check one entry of \(AA^{-1}\): row 1 of \(A\) times column 1: \(\tfrac14(2+2+0)=1\). Press the button to watch every row operation.</p>`,
  try: [{ t: 'Invert A step by step', op: 'inv', A: '1 2 0\n0 1 1\n1 0 2' }, { t: 'RREF of a rank-2 matrix', op: 'rref', A: '1 2 3\n2 4 6\n1 0 1' }],
  practice: [
    { q: R`Find the rank of \(\begin{bmatrix}1&2&3\\2&4&6\\1&0&1\end{bmatrix}\).`, s: R`Row 2 is twice row 1; rows 1 and 3 are independent. Rank 2.` },
    { q: R`Write the \(3\times3\) elementary matrix that adds 3 times row 1 to row 2, and its inverse.`, s: R`\(E=\begin{bmatrix}1&0&0\\3&1&0\\0&0&1\end{bmatrix}\), \(E^{-1}=\begin{bmatrix}1&0&0\\-3&1&0\\0&0&1\end{bmatrix}\).` },
    { q: R`For which \(k\) is \(\begin{bmatrix}1&k\\k&4\end{bmatrix}\) invertible?`, s: R`\(\det=4-k^2\neq0\), so \(k\neq\pm2\).` },
    { q: R`If \(A\) is \(3\times5\), what are the possible ranks? Can \(Ax=0\) have only the trivial solution?`, s: R`Rank is 0, 1, 2 or 3. No: nullity \(=5-\mathrm{rank}\ge2\).` }
  ],
  quiz: [
    { q: R`The rank of a \(3\times5\) matrix is at most`, o: ['3', '5', '8', '15'], a: 0, w: 'At most one pivot per row.' },
    { q: 'Row operations preserve', o: ['the column space', 'the row space', 'the determinant', 'the eigenvalues'], a: 1, w: 'The new rows are combinations of the old ones and vice versa. The column space can change; the rank does not.' },
    { q: R`A square matrix is invertible iff its RREF is`, o: ['upper triangular', R`\(I\)`, 'diagonal', 'symmetric'], a: 1, w: R`Full rank \(n\) means \(n\) pivots on the diagonal.` }
  ]
},
{
  id: 'm11', part: 'Matrices and systems', ref: '§3.3–3.4',
  title: 'Systems of linear equations',
  goals: ['Solve any system by Gaussian elimination', 'Write the solution set as particular + null space', 'Decide consistency from ranks'],
  concept: R`
<p>A system \(Ax=b\) with \(A\) of size \(m\times n\) is <b>consistent</b> iff \(\mathrm{rank}(A)=\mathrm{rank}[A\mid b]\), that is, iff \(b\) is in the column space of \(A\).</p>
<div class="thm"><b>Structure of solutions.</b> If \(x_p\) is one solution, every solution is \(x=x_p+x_h\) with \(Ax_h=0\). The solution set is \(x_p+N(A)\), a shifted copy of the null space.</div>
<p>The homogeneous system \(Ax=0\) always has \(x=0\), and has \(n-\mathrm{rank}(A)\) free parameters. If \(m<n\) there are always nonzero solutions.</p>
<p><b>Gaussian elimination.</b> Row reduce \([A\mid b]\). A row \([0\cdots0\mid c]\), \(c\neq0\): no solution. Otherwise, pivot columns give basic variables, the rest are free; set the free ones to parameters and read off the basic ones.</p>
<p>If \(A\) is square and invertible there is exactly one solution, \(x=A^{-1}b\). If \(A\) is square and singular, there are either none or infinitely many.</p>`,
  example: R`
<p>Solve</p>
\[ \begin{aligned} x_1+2x_2-x_3+x_4&=3\\ 2x_1+4x_2+x_3+5x_4&=12\\ x_1+2x_2+2x_3+4x_4&=9 \end{aligned} \]
<p>The RREF of \([A\mid b]\) has rows \((1,2,0,2\mid5)\), \((0,0,1,1\mid2)\) and a zero row. Pivots in columns 1 and 3; \(x_2=s\), \(x_4=t\) free:</p>
\[ x=\begin{bmatrix}5\\0\\2\\0\end{bmatrix}+s\begin{bmatrix}-2\\1\\0\\0\end{bmatrix}+t\begin{bmatrix}-2\\0\\-1\\1\end{bmatrix}. \]
<p>The first vector solves the system; the other two span \(N(A)\).</p>`,
  try: [{ t: 'Solve this system', op: 'solve', A: '1 2 -1 1\n2 4 1 5\n1 2 2 4', B: '3\n12\n9' }],
  practice: [
    { q: R`Solve \(x+y+z=6,\ x-y+z=2,\ 2x+y-z=1\).`, s: R`Subtracting the first two: \(2y=4\), \(y=2\). Then \(x+z=4\) and \(2x-z=-1\), so \(x=1\), \(z=3\). Solution \((1,2,3)\).` },
    { q: R`For which \((b_1,b_2)\) is \(x+2y=b_1,\ 2x+4y=b_2\) consistent?`, s: R`Subtracting twice the first from the second: \(0=b_2-2b_1\). Consistent iff \(b_2=2b_1\), and then there are infinitely many solutions.` },
    { q: R`A homogeneous system has 3 equations and 5 unknowns. How many solutions?`, s: R`Infinitely many: rank \(\le3\), so at least 2 free variables.` },
    { q: R`Solve \(x_1-x_2+2x_3=1,\ 2x_1-2x_2+4x_3=3\).`, s: R`Subtracting twice the first: \(0=1\). No solution.` }
  ],
  quiz: [
    { q: R`\(A\) is \(4\times4\) with rank 3. Then \(Ax=b\) has`, o: ['exactly one solution', 'no solution or infinitely many', 'always infinitely many', 'always no solution'], a: 1, w: 'Depends on b, but a free variable rules out uniqueness.' },
    { q: R`If \(x_p\) solves \(Ax=b\), all solutions are`, o: [R`\(x_p+N(A)\)`, R`\(x_p+R(A)\)`, R`multiples of \(x_p\)`, R`\(x_p\) only`], a: 0, w: R`\(A(x-x_p)=0\).` },
    { q: R`\(Ax=b\) is consistent iff`, o: [R`\(b\in N(A)\)`, R`\(b\) is in the column space of \(A\)`, R`\(A\) is square`, R`\(\det A\neq0\)`], a: 1, w: R`\(Ax\) is a combination of the columns.` }
  ]
},
{
  id: 'm12', part: 'Determinants', ref: 'Chapter 4',
  title: 'Determinants',
  goals: ['Compute determinants by cofactors and by row reduction', 'Use the properties of det', 'Read det as signed area or volume'],
  concept: R`
<p>For \(2\times2\): \(\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc\), the signed area of the parallelogram spanned by the columns (or rows). For \(n\times n\), expand along any row \(i\):</p>
\[ \det A=\sum_{j=1}^n(-1)^{i+j}A_{ij}\det\tilde A_{ij}, \]
<p>where \(\tilde A_{ij}\) deletes row \(i\) and column \(j\). Columns work the same way.</p>
<p><b>Row operations.</b> Swapping two rows changes the sign; multiplying a row by \(k\) multiplies det by \(k\); adding a multiple of one row to another changes nothing. So row reduce to triangular form, where det is the product of the diagonal.</p>
<div class="thm"><b>Key facts.</b> \(\det(AB)=\det A\det B\); \(\det A^t=\det A\); \(A\) is invertible iff \(\det A\neq0\), and then \(\det A^{-1}=1/\det A\); for \(n\times n\), \(\det(cA)=c^n\det A\).</div>
<p><b>Geometry.</b> \(|\det A|\) is the factor by which \(L_A\) scales area (in \(\mathbb{R}^2\)) or volume (in \(\mathbb{R}^3\)); a negative sign means orientation flips. Try it in the transformation explorer.</p>
<p><b>Cramer's rule.</b> If \(\det A\neq0\), the solution of \(Ax=b\) has \(x_k=\det M_k/\det A\), where \(M_k\) is \(A\) with column \(k\) replaced by \(b\).</p>`,
  example: R`
<p>\(\det\begin{bmatrix}2&0&1\\1&3&2\\1&1&1\end{bmatrix}\) by expansion along row 1:</p>
\[ 2(3\cdot1-2\cdot1)-0+1(1\cdot1-3\cdot1)=2-2=0. \]
<p>So the matrix is singular: its columns lie in one plane, and the parallelepiped they span has volume 0.</p>`,
  try: [{ t: 'Determinant with row steps', op: 'det', A: '2 0 1\n1 3 2\n1 1 1' }, { t: 'A 4×4 determinant', op: 'det', A: '1 2 0 3\n0 1 4 1\n2 0 1 0\n1 1 1 1' }],
  practice: [
    { q: R`Find \(\det\begin{bmatrix}1&2&3\\0&4&5\\0&0&6\end{bmatrix}\).`, s: R`Triangular, so \(1\cdot4\cdot6=24\).` },
    { q: R`\(A\) is \(3\times3\) with \(\det A=5\). Find \(\det(2A)\), \(\det(A^{-1})\), \(\det(A^t)\), \(\det(A^2)\).`, s: R`\(2^3\cdot5=40\); \(1/5\); \(5\); \(25\).` },
    { q: R`Use Cramer's rule on \(2x+y=5,\ x+3y=10\).`, s: R`\(\det A=5\). \(x=\det\begin{bmatrix}5&1\\10&3\end{bmatrix}/5=1\), \(y=\det\begin{bmatrix}2&5\\1&10\end{bmatrix}/5=3\).` },
    { q: R`Find the area of the triangle with vertices \((0,0),(4,1),(2,3)\).`, s: R`Half the parallelogram: \(\tfrac12|4\cdot3-1\cdot2|=5\).` }
  ],
  quiz: [
    { q: 'Swapping two rows of a matrix', o: ['leaves det unchanged', 'changes the sign of det', 'doubles det', 'makes det 0'], a: 1, w: 'Each swap flips orientation.' },
    { q: R`\(\det(AB)\) equals`, o: [R`\(\det A+\det B\)`, R`\(\det A\det B\)`, R`\(\det(BA)^{-1}\)`, 'nothing simple'], a: 1, w: 'Determinant is multiplicative.' },
    { q: R`A \(2\times2\) matrix maps the unit square to a region of area 6, flipping orientation. Its determinant is`, o: ['6', '−6', '1/6', '36'], a: 1, w: 'Area factor 6, negative sign for the flip.' }
  ]
},
{
  id: 'm13', part: 'Diagonalization', ref: '§5.1–5.3',
  title: 'Eigenvalues and diagonalization',
  goals: ['Find eigenvalues from the characteristic polynomial and eigenvectors from null spaces', 'Test diagonalizability with multiplicities', 'Compute \\(A^k\\) and steady states of Markov chains'],
  concept: R`
<p>A nonzero \(v\) is an <b>eigenvector</b> of \(A\) with <b>eigenvalue</b> \(\lambda\) if \(Av=\lambda v\): \(A\) only stretches \(v\). Since \((A-\lambda I)v=0\) needs a nonzero solution, \(\lambda\) is an eigenvalue iff</p>
\[ \det(A-\lambda I)=0. \]
<p>\(\det(A-tI)\) is the <b>characteristic polynomial</b>. The <b>eigenspace</b> \(E_\lambda=N(A-\lambda I)\).</p>
<p><b>Multiplicities.</b> The algebraic multiplicity of \(\lambda\) is its multiplicity as a root; the geometric multiplicity is \(\dim E_\lambda\). Always \(1\le\dim E_\lambda\le\) algebraic multiplicity.</p>
<div class="thm"><b>Diagonalization test.</b> \(A\) is diagonalizable (\(A=QDQ^{-1}\), \(D\) diagonal) iff there is a basis of eigenvectors iff the characteristic polynomial splits and \(\dim E_\lambda\) equals the algebraic multiplicity for every \(\lambda\). Eigenvectors for distinct eigenvalues are independent, so \(n\) distinct eigenvalues are enough.</div>
<p>The columns of \(Q\) are the eigenvectors; the diagonal of \(D\) holds the matching eigenvalues. Then \(A^k=QD^kQ^{-1}\).</p>
<p><b>Useful checks.</b> Sum of eigenvalues \(=\mathrm{tr}A\); product \(=\det A\). Over \(\mathbb{R}\) some matrices (rotations) have no real eigenvalues.</p>
<p><b>Markov chains.</b> A transition matrix has nonnegative entries with columns summing to 1. It has eigenvalue 1; for a regular chain the eigenvector for 1, scaled to sum 1, is the long-run state.</p>`,
  example: R`
<p>\(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\): \(\det(A-\lambda I)=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)\).</p>
<p>\(E_5=N\begin{bmatrix}-1&1\\2&-2\end{bmatrix}=\mathrm{span}\{(1,1)\}\); \(E_2=N\begin{bmatrix}2&1\\2&1\end{bmatrix}=\mathrm{span}\{(1,-2)\}\).</p>
\[ A=QDQ^{-1},\quad Q=\begin{bmatrix}1&1\\1&-2\end{bmatrix},\quad D=\begin{bmatrix}5&0\\0&2\end{bmatrix}. \]
<p>Check: \(A(1,-2)=(2,-4)=2(1,-2)\). Load \(A\) into the transformation explorer: the two dashed eigen-lines are the only lines the map keeps in place.</p>`,
  try: [{ t: 'Eigen-analysis of A', op: 'eigen', A: '4 1\n2 3' }, { t: 'A matrix that is not diagonalizable', op: 'eigen', A: '1 1\n0 1' }, { t: 'Markov steady state', op: 'eigen', A: '0.9 0.2\n0.1 0.8' }],
  practice: [
    { q: R`Is \(\begin{bmatrix}1&1\\0&1\end{bmatrix}\) diagonalizable?`, s: R`No. \(\lambda=1\) has algebraic multiplicity 2, but \(E_1=N\begin{bmatrix}0&1\\0&0\end{bmatrix}=\mathrm{span}\{e_1\}\) has dimension 1.` },
    { q: R`Find the eigenvalues of rotation by \(90^\circ\), \(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\).`, s: R`\(\lambda^2+1=0\): none over \(\mathbb{R}\); \(\pm i\) over \(\mathbb{C}\). No real line is kept in place.` },
    { q: R`Use the example above to find a formula for \(A^k\).`, s: R`\(Q^{-1}=\tfrac13\begin{bmatrix}2&1\\1&-1\end{bmatrix}\), so \(A^k=\tfrac13\begin{bmatrix}2\cdot5^k+2^k&5^k-2^k\\2\cdot5^k-2^{k+1}&5^k+2^{k+1}\end{bmatrix}\). At \(k=1\) this gives \(A\).` },
    { q: R`Find the steady state of the Markov matrix \(\begin{bmatrix}0.9&0.2\\0.1&0.8\end{bmatrix}\).`, s: R`\((P-I)v=0\): \(-0.1v_1+0.2v_2=0\), so \(v_1=2v_2\). Scaled to sum 1: \((2/3,\,1/3)\).` }
  ],
  quiz: [
    { q: 'The sum of the eigenvalues (with multiplicity) equals', o: ['the determinant', 'the trace', 'the rank', 'the size n'], a: 1, w: 'The product equals the determinant.' },
    { q: R`A \(3\times3\) matrix with 3 distinct real eigenvalues is`, o: ['always diagonalizable', 'never diagonalizable', 'diagonalizable only if symmetric', 'singular'], a: 0, w: 'Three independent eigenvectors form a basis.' },
    { q: R`\(\lambda\) is an eigenvalue of \(A\) iff`, o: [R`\(A-\lambda I\) is invertible`, R`\(\det(A-\lambda I)=0\)`, R`\(\lambda=\mathrm{tr}A\)`, R`\(A\lambda=0\)`], a: 1, w: R`Then \((A-\lambda I)v=0\) has a nonzero solution.` }
  ]
},
{
  id: 'm14', part: 'Inner product spaces', ref: '§6.1–6.2',
  title: 'Inner products and Gram–Schmidt',
  goals: ['Work with inner products, norms and orthogonality', 'Run Gram–Schmidt by hand', 'Find orthogonal complements and projections'],
  concept: R`
<p>An <b>inner product</b> on \(V\) (over \(\mathbb{R}\) or \(\mathbb{C}\)) assigns a scalar \(\langle x,y\rangle\) with: linear in \(x\); \(\langle x,y\rangle=\overline{\langle y,x\rangle}\); \(\langle x,x\rangle>0\) for \(x\neq0\). Examples: the dot product on \(\mathbb{R}^n\); \(\langle x,y\rangle=\sum x_i\bar y_i\) on \(\mathbb{C}^n\); \(\langle f,g\rangle=\int_0^1 f(t)g(t)\,dt\) on continuous functions; \(\langle A,B\rangle=\mathrm{tr}(B^*A)\) on matrices.</p>
<p>The <b>norm</b> is \(\|x\|=\sqrt{\langle x,x\rangle}\). Two key inequalities:</p>
\[ |\langle x,y\rangle|\le\|x\|\,\|y\|\ \ \text{(Cauchy–Schwarz)},\qquad \|x+y\|\le\|x\|+\|y\|. \]
<p>\(x\) and \(y\) are <b>orthogonal</b> if \(\langle x,y\rangle=0\). An <b>orthonormal</b> set is orthogonal with unit vectors; orthogonal nonzero vectors are independent. In an orthonormal basis, coordinates are inner products: \(x=\sum\langle x,v_i\rangle v_i\).</p>
<div class="thm"><b>Gram–Schmidt.</b> From independent \(w_1,\dots,w_n\), set \(v_1=w_1\) and \[ v_k=w_k-\sum_{j<k}\frac{\langle w_k,v_j\rangle}{\|v_j\|^2}v_j. \] The \(v_k\) are orthogonal and \(\mathrm{span}\{v_1..v_k\}=\mathrm{span}\{w_1..w_k\}\). Divide by norms for an orthonormal basis.</div>
<p><b>Orthogonal complement.</b> \(S^\perp=\{x:\langle x,y\rangle=0\ \forall y\in S\}\). For a subspace \(W\) of a finite-dimensional \(V\): \(V=W\oplus W^\perp\) and \(\dim W+\dim W^\perp=\dim V\). The <b>orthogonal projection</b> of \(x\) onto \(W\), with orthonormal basis \(\{v_i\}\), is \(\sum\langle x,v_i\rangle v_i\): the closest point of \(W\) to \(x\). In \(\mathbb{R}^n\), the complement of the row space of \(A\) is \(N(A)\).</p>`,
  example: R`
<p>Gram–Schmidt on \(w_1=(1,1,0)\), \(w_2=(2,0,1)\), \(w_3=(1,1,1)\):</p>
\[ \begin{aligned} v_1&=(1,1,0)\\ v_2&=(2,0,1)-\tfrac{2}{2}(1,1,0)=(1,-1,1)\\ v_3&=(1,1,1)-\tfrac22(1,1,0)-\tfrac13(1,-1,1)=\left(-\tfrac13,\tfrac13,\tfrac23\right) \end{aligned} \]
<p>Check: \(v_3\cdot v_1=0\) and \(v_3\cdot v_2=-\tfrac13-\tfrac13+\tfrac23=0\). Orthonormal basis: \(\tfrac{1}{\sqrt2}(1,1,0)\), \(\tfrac{1}{\sqrt3}(1,-1,1)\), \(\tfrac{1}{\sqrt6}(-1,1,2)\).</p>`,
  try: [{ t: 'Gram–Schmidt on the columns', op: 'gs', A: '1 2 1\n1 0 1\n0 1 1' }, { t: 'Complement of span{(1,1,1)}', op: 'spaces', A: '1 1 1' }],
  practice: [
    { q: R`Project \(x=(3,4)\) onto the line spanned by \(u=(1,2)\).`, s: R`\(\frac{x\cdot u}{u\cdot u}u=\frac{11}{5}(1,2)=(\tfrac{11}{5},\tfrac{22}{5})\). The remainder \((\tfrac45,-\tfrac25)\) is orthogonal to \(u\).` },
    { q: R`Find \(W^\perp\) for \(W=\mathrm{span}\{(1,1,1)\}\) in \(\mathbb{R}^3\).`, s: R`\(\{x:x_1+x_2+x_3=0\}\), a plane, basis \((-1,1,0),(-1,0,1)\). \(1+2=3\).` },
    { q: R`With \(\langle f,g\rangle=\int_0^1fg\), are \(1\) and \(t-\tfrac12\) orthogonal? Find \(\|t-\tfrac12\|\).`, s: R`\(\int_0^1(t-\tfrac12)\,dt=0\), yes. \(\|t-\tfrac12\|^2=\int_0^1(t-\tfrac12)^2dt=\tfrac1{12}\), so the norm is \(1/(2\sqrt3)\).` },
    { q: R`Check Cauchy–Schwarz for \(x=(1,2,2)\), \(y=(3,0,4)\).`, s: R`\(\langle x,y\rangle=11\), \(\|x\|=3\), \(\|y\|=5\): \(11\le15\).` }
  ],
  quiz: [
    { q: 'Nonzero mutually orthogonal vectors are', o: ['always independent', 'sometimes dependent', 'always a basis of the space', 'unit vectors'], a: 0, w: R`Take the inner product of a relation with each \(v_i\).` },
    { q: R`\(W\) is a plane through 0 in \(\mathbb{R}^3\). \(\dim W^\perp=\)`, o: ['0', '1', '2', '3'], a: 1, w: R`\(2+\dim W^\perp=3\).` },
    { q: R`Gram–Schmidt applied to a dependent list`, o: ['fails silently', 'produces a zero vector at a dependent step', 'gives an orthonormal basis anyway', 'changes the span'], a: 1, w: 'That vector is already in the span of the earlier ones, so nothing is left after subtracting projections. The workbench skips it and tells you.' }
  ]
},
{
  id: 'm15', part: 'Inner product spaces', ref: '§6.3',
  title: 'Least squares',
  goals: ['Explain least squares as orthogonal projection', 'Solve the normal equations', 'Fit lines and curves to data'],
  concept: R`
<p>When \(Ax=b\) has no solution, find \(\hat x\) that makes \(\|A\hat x-b\|\) as small as possible. \(A\hat x\) must be the point of the column space nearest to \(b\), its orthogonal projection, so the error \(b-A\hat x\) is orthogonal to every column:</p>
\[ A^t(b-A\hat x)=0\quad\Longleftrightarrow\quad A^tA\,\hat x=A^tb. \]
<p>These are the <b>normal equations</b>; they always have a solution. If the columns of \(A\) are independent, \(A^tA\) is invertible and \(\hat x=(A^tA)^{-1}A^tb\) is unique.</p>
<p><b>Fitting a line</b> \(y=c_0+c_1t\) to points \((t_i,y_i)\): the rows of \(A\) are \((1,t_i)\) and \(b=(y_i)\). For a parabola, add a column \(t_i^2\).</p>
<p>(For a consistent system with many solutions, Friedberg also finds the <i>minimal</i> solution: the unique one in the row space of \(A\).)</p>`,
  example: R`
<p>Fit \(y=c_0+c_1t\) to \((0,1),(1,3),(2,4),(3,4)\).</p>
\[ A=\begin{bmatrix}1&0\\1&1\\1&2\\1&3\end{bmatrix},\ b=\begin{bmatrix}1\\3\\4\\4\end{bmatrix},\quad A^tA=\begin{bmatrix}4&6\\6&14\end{bmatrix},\ A^tb=\begin{bmatrix}12\\23\end{bmatrix}. \]
<p>Solving gives \(c_0=\tfrac32\), \(c_1=1\): the line \(y=1.5+t\). The errors \((-0.5,0.5,0.5,-0.5)\) sum to 0 and are orthogonal to \((0,1,2,3)\), as the theory predicts.</p>`,
  try: [{ t: 'Fit the line', op: 'lsq', A: '1 0\n1 1\n1 2\n1 3', B: '1\n3\n4\n4' }],
  practice: [
    { q: R`Find the least-squares solution of \(x=1,\ x=2,\ x=6\).`, s: R`\(A=(1,1,1)^t\): \(3x=9\), so \(x=3\), the mean.` },
    { q: R`Fit \(y=ct\) (through the origin) to \((1,2),(2,3),(3,7)\).`, s: R`\(c=\frac{\sum t_iy_i}{\sum t_i^2}=\frac{2+6+21}{14}=\frac{29}{14}\).` },
    { q: R`Project \(b=(3,4,5)\) onto the column space of \(\begin{bmatrix}1&0\\0&1\\0&0\end{bmatrix}\).`, s: R`The column space is the \(xy\)-plane, so \((3,4,0)\), with error \((0,0,5)\).` },
    { q: R`Set up the normal equations to fit \(y=c_0+c_1t+c_2t^2\) to \((-1,2),(0,1),(1,2),(2,5)\).`, s: R`Rows of \(A\): \((1,t,t^2)\) = \((1,-1,1),(1,0,0),(1,1,1),(1,2,4)\); \(b=(2,1,2,5)\). Solving gives \(y=1+t^2\), which fits exactly.` }
  ],
  quiz: [
    { q: R`The least-squares error \(b-A\hat x\) is orthogonal to`, o: [R`\(b\)`, R`the column space of \(A\)`, R`the null space of \(A\)`, R`\(\hat x\)`], a: 1, w: R`That is what \(A^t(b-A\hat x)=0\) says.` },
    { q: R`\(A^tA\) is invertible exactly when`, o: [R`\(A\) is square`, R`the columns of \(A\) are independent`, R`\(b\neq0\)`, R`\(A\) is symmetric`], a: 1, w: R`\(N(A^tA)=N(A)\).` },
    { q: R`If \(Ax=b\) is consistent, the least-squares solutions are`, o: ['the actual solutions', 'empty', 'always unique', 'zero'], a: 0, w: 'The minimum error is 0.' }
  ]
},
{
  id: 'm16', part: 'Inner product spaces', ref: '§6.4–6.7',
  title: 'Spectral theorem and SVD',
  goals: ['Orthogonally diagonalize a symmetric matrix', 'Know adjoints, normal, unitary and orthogonal operators', 'Compute and interpret a singular value decomposition'],
  concept: R`
<p>The <b>adjoint</b> \(A^*\) is the conjugate transpose (the transpose for real matrices): \(\langle Ax,y\rangle=\langle x,A^*y\rangle\). \(A\) is <b>self-adjoint</b> if \(A^*=A\) (real symmetric), <b>normal</b> if \(AA^*=A^*A\), <b>unitary</b>/<b>orthogonal</b> if \(A^*A=I\) (columns orthonormal; lengths and angles preserved; \(|\det|=1\)).</p>
<div class="thm"><b>Spectral theorem.</b> Over \(\mathbb{R}\), \(A\) is symmetric iff \(A=QDQ^t\) with \(Q\) orthogonal and \(D\) real diagonal. Over \(\mathbb{C}\), \(A\) is normal iff \(A=UDU^*\) with \(U\) unitary. Eigenvalues of self-adjoint matrices are real, and eigenvectors for different eigenvalues are orthogonal.</div>
<p>To orthogonally diagonalize: find eigenvalues, an orthonormal basis of each eigenspace (Gram–Schmidt if it has dimension above 1), and put them in \(Q\).</p>
<p><b>Singular value decomposition.</b> Every \(m\times n\) matrix factors as \(A=U\Sigma V^*\), with \(U,V\) unitary and \(\Sigma\) diagonal with \(\sigma_1\ge\sigma_2\ge\dots\ge0\). The \(\sigma_i\) are the square roots of the eigenvalues of \(A^*A\); \(V\)'s columns are its orthonormal eigenvectors; \(u_i=Av_i/\sigma_i\). The number of nonzero \(\sigma_i\) is the rank. Geometrically, \(A\) maps the unit circle to an ellipse with semi-axes \(\sigma_i\) along \(u_i\). Keeping the largest few \(\sigma_i\) gives the best low-rank approximation (used for image compression and PCA), and \(A^\dagger=V\Sigma^\dagger U^*\) is the pseudoinverse.</p>`,
  example: R`
<p><b>Orthogonal diagonalization.</b> \(A=\begin{bmatrix}2&1\\1&2\end{bmatrix}\) has eigenvalues 3 and 1 with unit eigenvectors \(\tfrac1{\sqrt2}(1,1)\), \(\tfrac1{\sqrt2}(1,-1)\), which are orthogonal. So \(A=QDQ^t\) with \(Q=\tfrac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}\), \(D=\mathrm{diag}(3,1)\).</p>
<p><b>SVD.</b> For \(A=\begin{bmatrix}3&0\\4&5\end{bmatrix}\), \(A^tA=\begin{bmatrix}25&20\\20&25\end{bmatrix}\) has eigenvalues 45 and 5, so \(\sigma_1=3\sqrt5\), \(\sigma_2=\sqrt5\), \(v_1=\tfrac1{\sqrt2}(1,1)\), \(v_2=\tfrac1{\sqrt2}(1,-1)\), and \(u_1=Av_1/\sigma_1=\tfrac1{\sqrt{10}}(1,3)\), \(u_2=\tfrac1{\sqrt{10}}(3,-1)\).</p>`,
  try: [{ t: 'Eigen-analysis of a symmetric matrix', op: 'eigen', A: '2 1\n1 2' }, { t: 'SVD of [3 0; 4 5]', op: 'svd', A: '3 0\n4 5' }, { t: 'SVD of a rank-1 matrix', op: 'svd', A: '1 2\n2 4\n3 6' }],
  practice: [
    { q: R`Orthogonally diagonalize \(\begin{bmatrix}5&2\\2&2\end{bmatrix}\).`, s: R`\(\lambda^2-7\lambda+6=(\lambda-6)(\lambda-1)\). \(E_6=\mathrm{span}\{(2,1)\}\), \(E_1=\mathrm{span}\{(1,-2)\}\). \(Q=\tfrac1{\sqrt5}\begin{bmatrix}2&1\\1&-2\end{bmatrix}\), \(D=\mathrm{diag}(6,1)\).` },
    { q: R`Find the singular values of \(\begin{bmatrix}1&1\\0&0\end{bmatrix}\).`, s: R`\(A^tA=\begin{bmatrix}1&1\\1&1\end{bmatrix}\) has eigenvalues 2, 0, so \(\sigma=\sqrt2,0\). Rank 1.` },
    { q: R`Why is \(|\det Q|=1\) for an orthogonal \(Q\)?`, s: R`\(Q^tQ=I\) gives \(\det(Q)^2=1\).` },
    { q: R`Show a real symmetric \(A\) has orthogonal eigenvectors for different eigenvalues \(\lambda\neq\mu\).`, s: R`\(\lambda\langle u,v\rangle=\langle Au,v\rangle=\langle u,Av\rangle=\mu\langle u,v\rangle\), so \((\lambda-\mu)\langle u,v\rangle=0\).` }
  ],
  quiz: [
    { q: 'The eigenvalues of a real symmetric matrix are', o: ['always real', 'always positive', 'always distinct', 'possibly complex'], a: 0, w: 'Self-adjoint operators have real eigenvalues.' },
    { q: 'The number of nonzero singular values of A equals', o: ['the number of rows', 'the rank of A', 'the trace', 'the number of distinct eigenvalues'], a: 1, w: R`\(\mathrm{rank}A=\mathrm{rank}A^tA\).` },
    { q: R`Singular values of \(A\) are`, o: [R`eigenvalues of \(A\)`, R`square roots of eigenvalues of \(A^tA\)`, R`diagonal entries of \(A\)`, R`entries of \(A^tA\)`], a: 1, w: 'They are always real and nonnegative, even when A has complex eigenvalues.' }
  ]
}
];
