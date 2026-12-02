/* 易于理解的线性代数 · 内容数据
 * 章节划分参考：同济大学数学科学学院《工程数学 线性代数》第七版（高等教育出版社，2023）
 * 说明：本文件同时被微信小程序与网页预览加载，使用 UMD 包装。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LA_DATA = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return {
    meta: {
      title: '易于理解的线性代数',
      subtitle: '把矩阵看成动作，把行列式看成面积',
      textbook: '同济大学数学科学学院《工程数学 线性代数》第七版',
      publisher: '高等教育出版社 · 2023',
      description: '面向零基础学习者的直观线性代数手册。每一章按同济第七版教材的小节分类，每个概念都从一句话直觉、生活比喻、几何画面和数学语言四个角度解释；能画出来的，都配了可拖动的 Canvas 动画。',
      conceptCount: 36,
      animCount: 32
    },
    chapters: [
      {
        id: 'ch1',
        no: '01',
        title: '行列式',
        en: 'Determinants',
        glyph: '▱',
        color: '#C2410C',
        soft: '#FBEADF',
        subtitle: '它不是一张数字表，而是一个“伸缩倍数”',
        intro: '行列式回答一个很朴素的问题：这个方阵把空间放大或缩小了多少倍？符号则告诉你，空间有没有被翻面。先看面积和体积，再去记那些复杂的展开式，会轻松很多。',
        sections: [
          { id: 's1', label: '§1', title: '二阶与三阶行列式', summary: '从平行四边形面积、平行六面体体积认识行列式。' },
          { id: 's2', label: '§2', title: '全排列和对换', summary: '排列的奇偶性，决定了行列式每一项前面的正负号。' },
          { id: 's3', label: '§3', title: 'n 阶行列式的定义', summary: '把“每行每列各挑一个”的所有乘积带符号加起来。' },
          { id: 's4', label: '§4', title: '行列式的性质', summary: '换行翻面、倍乘提出来、剪切不变——计算的底层规则。' },
          { id: 's5', label: '§5', title: '行列式按行（列）展开', summary: '沿一行或一列拆开，把 n 阶降成 n−1 阶。' }
        ],
        concepts: [
          {
            id: 'det2',
            section: 's1',
            title: '二阶行列式：平行四边形的面积',
            kicker: '先看面积，再记 ad − bc',
            oneLine: '二阶行列式 ad − bc 的绝对值，是矩阵两列张成的平行四边形面积；符号表示面积有没有被“翻面”。',
            keywords: ['二阶行列式', '面积', 'ad-bc', '方向'],
            anim: { key: 'det2', hint: '看单位正方形怎样被拉成平行四边形，面积怎样变成 ad − bc' },
            intuition: '把矩阵的两列看成两个箭头。它们从原点出发，张成一个平行四边形。行列式就是这个平行四边形的“有向面积”：大小是面积，正负是方向。',
            analogy: { title: '生活比喻', text: '像用两根斜着的尺子围出一块地。ad − bc 不是死记硬背的公式，而是这块地的面积。' },
            geometry: { title: '几何画面', text: '单位正方形被矩阵 [[a,b],[c,d]] 拉成平行四边形。ad − bc > 0 时方向不变；< 0 时像翻书一样翻面；= 0 时被压成一条线。' },
            formula: {
              title: '数学语言',
              lines: ['det A = | a  b |', '        | c  d |  =  ad − bc', '', '面积 = |det A|'],
              note: '竖线是行列式的记号，不是绝对值；算面积时才加绝对值。'
            },
            steps: [
              { title: '看两列', text: '第一列 (a, c)，第二列 (b, d)，它们是平行四边形的两条边。' },
              { title: '围成图形', text: '把两个箭头的终点连起来，就得到平行四边形。' },
              { title: '算面积', text: '底乘高化简后正好是 ad − bc，符号记录方向。' }
            ],
            pitfall: 'det 是“有向面积”，不是普通面积。题目问面积时，记得加绝对值。',
            remember: '二阶行列式 = 两列箭头围成的有向面积。',
            related: ['det3', 'collapse']
          },
          {
            id: 'det3',
            section: 's1',
            title: '三阶行列式：平行六面体的体积',
            kicker: '从“面积”升一维到“体积”',
            oneLine: '三阶行列式的绝对值，是三列向量张成的平行六面体体积；符号表示这组向量是右手系还是左手系。',
            keywords: ['三阶行列式', '体积', '平行六面体', '定向'],
            anim: { key: 'det3', hint: '看单位立方体怎样被三列向量拉斜，体积数字怎样变化' },
            intuition: '二阶看面积，三阶看体积。三列向量是三条棱，围出一个斜箱子；det 就是这个箱子的“有向体积”。',
            analogy: { title: '生活比喻', text: '像把三根长短不一的筷子斜着搭成一个盒子，行列式告诉你这个盒子能装多少。' },
            geometry: { title: '几何画面', text: '单位立方体被 3×3 矩阵压斜成平行六面体。det 的绝对值是体积倍数；det = 0 表示三条棱共面，箱子被压扁。' },
            formula: {
              title: '数学语言',
              lines: ['|det A| = 三列向量张成的体积', 'det A > 0：右手系', 'det A < 0：左手系', 'det A = 0 ⇔ 三向量共面'],
              note: '三阶行列式有 6 项；对角线法则只对二阶、三阶成立。'
            },
            steps: [
              { title: '看三条棱', text: '矩阵的三列就是平行六面体从一个顶点出发的三条棱。' },
              { title: '算体积', text: '底面积乘高，化简后就是三阶行列式。' },
              { title: '看符号', text: '交换两条棱，箱子镜像翻转，体积不变、符号相反。' }
            ],
            pitfall: '不要用“对角线法则”去算四阶及以上；那只适用于二、三阶。',
            remember: '三阶行列式 = 三条棱围成的有向体积。',
            related: ['det2', 'detN', 'collapse']
          },
          {
            id: 'detN',
            section: 's3',
            title: 'n 阶行列式：一张带符号的“挑选表”',
            kicker: '全排列与逆序数，决定每一项的正负',
            oneLine: 'n 阶行列式是从每一行、每一列各挑一个数相乘，再按“挑选顺序”的奇偶性加上正负号，最后全部相加。',
            keywords: ['n阶行列式', '全排列', '逆序数', '定义'],
            anim: { key: 'detN', hint: '看 3×3 的 6 种配对逐一出现，正负号怎样由逆序数决定' },
            intuition: '把行列式想成一场配对游戏：每一行选一个数，每一列也只能选一次。每一种配对贡献一个乘积；配对顺序的“交叉次数”决定它是加还是减。',
            analogy: { title: '生活比喻', text: '像 n 个人和 n 把椅子一一配对。配对的“绕圈次数”是偶数就加分，奇数就减分。' },
            geometry: { title: '几何画面', text: '三阶时 6 种配对对应 6 个项；二阶时 2 种配对就是 ad 和 −bc。所有项加起来，才是完整的体积。' },
            formula: {
              title: '数学语言',
              lines: ['det A = Σ (−1)^τ(p) a₁p₁ a₂p₂ … aₙpₙ', '', 'p 是 1…n 的一个排列', 'τ(p) 是排列 p 的逆序数'],
              note: '“每行每列各取一个”是关键词；重复取同一行或同一列都不合法。'
            },
            steps: [
              { title: '选位置', text: '第 1 行选一列，第 2 行选另一列……每列只能用一次。' },
              { title: '数逆序', text: '看列号排列的逆序数 τ，偶数取 +，奇数取 −。' },
              { title: '全部相加', text: '把 n! 个带符号的乘积加起来，就是行列式。' }
            ],
            pitfall: '不是把同一行的数随便相乘；每一项必须行、列都不重复。',
            remember: 'n 阶行列式 = 所有“每行每列各取一个”的带符号乘积之和。',
            related: ['det2', 'det3', 'cofactor']
          },
          {
            id: 'detProps',
            section: 's4',
            title: '行列式的性质：换行翻面，剪切不变',
            kicker: '让计算“变形但不改变值”',
            oneLine: '交换两行，行列式变号；把一行的倍数加到另一行，行列式不变。这两条让复杂的行列式可以越算越简单。',
            keywords: ['行列式性质', '换行', '剪切', '倍乘'],
            anim: { key: 'detProps', hint: '看换行怎样翻面，剪切怎样保持面积不变' },
            intuition: '行列式对“方向”很敏感，对“斜切”不敏感。交换两行像把纸翻面；把一行斜着推过去，像把平行四边形推成同底等高的另一个平行四边形。',
            analogy: { title: '生活比喻', text: '一摞书换两层，正面变反面；把书斜着推，体积不变。' },
            geometry: { title: '几何画面', text: '交换两列，平行四边形从逆时针变顺时针，面积相同、符号相反；剪切让形状变斜，但底和高不变。' },
            formula: {
              title: '数学语言',
              lines: ['交换两行：det → −det', '某行乘 k：det → k·det', '某行加另一行的 k 倍：det 不变', '两行相同或成比例：det = 0'],
              note: '“某行乘 k”是整体乘 k；“某行加另一行的 k 倍”才保持不变。'
            },
            steps: [
              { title: '先找零', text: '用“某行加另一行倍数”制造尽可能多的 0。' },
              { title: '再提公因子', text: '某行有公因子 k，可以提到行列式外面。' },
              { title: '化成三角', text: '上三角行列式等于对角线元素之积。' }
            ],
            pitfall: '别把“某行乘 k”和“某行加另一行的 k 倍”混了：前者改变值，后者不改变值。',
            remember: '换行变号，倍乘提 k，剪切不变。',
            related: ['collapse', 'cofactor']
          },
          {
            id: 'cofactor',
            section: 's5',
            title: '按行展开：把 n 阶降成 n−1 阶',
            kicker: '大问题拆成小问题',
            oneLine: '沿任意一行（或一列）展开：每个元素乘上它的代数余子式，再交错相加。',
            keywords: ['代数余子式', '按行展开', '余子式', '降阶'],
            anim: { key: 'cofactor', hint: '看第一行每个元素怎样“划掉一行一列”，留下一个二阶行列式' },
            intuition: '直接算 n 阶要处理很多项。按一行展开，是把大问题拆成若干个“划掉一行一列”的小问题，分别处理再合起来。',
            analogy: { title: '生活比喻', text: '像拆快递：沿着一条边剪开，大盒子变成几个小盒子，分别处理再合起来。' },
            geometry: { title: '几何画面', text: '三阶体积可以看成三个“斜切薄片”的体积之和；每个薄片是一个二阶行列式。' },
            formula: {
              title: '数学语言',
              lines: ['det A = aᵢ₁Aᵢ₁ + aᵢ₂Aᵢ₂ + … + aᵢₙAᵢₙ', '', 'Aᵢⱼ = (−1)^(i+j) Mᵢⱼ', 'Mᵢⱼ：划掉第 i 行第 j 列后的余子式'],
              note: '代数余子式 Aᵢⱼ 带符号；余子式 Mᵢⱼ 不带符号。'
            },
            steps: [
              { title: '选一行', text: '优先选 0 最多的那一行或那一列。' },
              { title: '划行列', text: '对每个元素，划掉它所在的行和列，得到余子式。' },
              { title: '带符号相加', text: '乘上 (−1)^(i+j)，再全部加起来。' }
            ],
            pitfall: '符号 (−1)^(i+j) 是位置决定的“棋盘格”，别漏掉。',
            remember: '按行展开 = 元素 × 带符号的余子式，再相加。',
            related: ['detN', 'det3']
          },
          {
            id: 'collapse',
            section: 's4',
            title: '行列式为 0：空间被压扁了',
            kicker: '信息丢了，就回不去了',
            oneLine: 'det A = 0 表示矩阵把空间压到了更低的维度：正方形变线段，立方体变平面。',
            keywords: ['行列式为0', '降维', '不可逆', '线性相关'],
            anim: { key: 'collapse', hint: '拖动看面积怎样趋近 0，正方形怎样被压成一条线' },
            intuition: '行列式是体积倍数。倍数变成 0，说明原来的“厚度”消失了。三维被压成二维，二维被压成一维。',
            analogy: { title: '生活比喻', text: '像把一张纸从正面看还有面积，侧过来就只剩一条线。' },
            geometry: { title: '几何画面', text: 'det = 0 时，矩阵的列向量线性相关，所有列都落在更低维的子空间里。' },
            formula: {
              title: '数学语言',
              lines: ['det A = 0', '⇔ 列向量线性相关', '⇔ A 不可逆', '⇔ Ax = 0 有非零解'],
              note: '这四个说法在方阵里是同一件事的四种表达。'
            },
            steps: [
              { title: '看面积', text: '单位正方形被压成线段，面积倍数为 0。' },
              { title: '看列向量', text: '两列共线，第二列没有提供新方向。' },
              { title: '看方程', text: '存在非零向量被压到原点，所以不可逆。' }
            ],
            pitfall: 'det = 0 不是“矩阵没有用”，而是“信息丢了，无法唯一还原”。',
            remember: 'det = 0 ⇔ 空间被压扁 ⇔ 不可逆。',
            related: ['detProps', 'inverse', 'rank']
          }
        ]
      },
      {
        id: 'ch2',
        no: '02',
        title: '矩阵及其运算',
        en: 'Matrices',
        glyph: '▦',
        color: '#3730A3',
        soft: '#E8E7FB',
        subtitle: '矩阵不是表格，是一台“线性变换机器”',
        intro: '把矩阵看成动作：它把输入向量送到输出向量。矩阵乘法是两台机器接力，逆矩阵是倒放，克拉默法则是在用面积比解方程。',
        sections: [
          { id: 's1', label: '§1', title: '线性方程组和矩阵', summary: '用矩阵统一表示方程组，并理解矩阵是线性变换。' },
          { id: 's2', label: '§2', title: '矩阵的运算', summary: '加法、数乘、乘法、转置，以及它们背后的动作含义。' },
          { id: 's3', label: '§3', title: '逆矩阵', summary: '把变换倒放；行列式非零才做得到。' },
          { id: 's4', label: '§4', title: '克拉默法则', summary: '用行列式的比值直接写出方程组的解。' },
          { id: 's5', label: '§5', title: '矩阵分块法', summary: '把大矩阵切成小块，像小矩阵一样运算。' }
        ],
        concepts: [
          {
            id: 'matrixTransform',
            section: 's1',
            title: '矩阵：给变换拍一张“操作表”',
            kicker: '看列，不要只看数字',
            oneLine: '一个 m×n 矩阵，就是把 n 维输入变成 m 维输出的线性机器；它的列，就是基向量被送到哪里。',
            keywords: ['矩阵', '线性变换', '基向量', '网格'],
            anim: { key: 'matrixTransform', hint: '看单位网格怎样被矩阵拉伸、旋转，两列就是 e₁、e₂ 的新位置' },
            intuition: '看一个矩阵，不要只看数字。看它的两列：第一列是 e₁ 的新位置，第二列是 e₂ 的新位置。整个网格怎么动，就全知道了。',
            analogy: { title: '生活比喻', text: '像一张“动作说明书”：原来朝东的单位箭头，被送到第一列；朝北的，被送到第二列。' },
            geometry: { title: '几何画面', text: '网格线保持平行、等距，原点不动。矩阵把单位正方形拉成平行四边形。' },
            formula: {
              title: '数学语言',
              lines: ['A = [a₁  a₂  …  aₙ]', 'T(x) = Ax', 'A eⱼ = 第 j 列'],
              note: '矩阵的列不是随便排的数字，而是基向量的去向。'
            },
            steps: [
              { title: '找 e₁', text: '输入 (1,0)，输出就是矩阵的第一列。' },
              { title: '找 e₂', text: '输入 (0,1)，输出就是矩阵的第二列。' },
              { title: '看整体', text: '所有向量都是基向量的线性组合，所以整个变换被确定。' }
            ],
            pitfall: '矩阵的列不是“行数据”；它记录的是基向量被送到哪里。',
            remember: '矩阵 = 线性变换；列 = 基向量的像。',
            related: ['matrixMultiply', 'inverse', 'matrixRepresentation']
          },
          {
            id: 'matrixMultiply',
            section: 's2',
            title: '矩阵乘法：把两个动作接起来',
            kicker: '先 B 后 A，顺序不能反',
            oneLine: 'AB 表示先做 B，再做 A；矩阵乘法就是两个线性变换的接力。',
            keywords: ['矩阵乘法', '复合变换', '顺序', 'AB'],
            anim: { key: 'matrixMultiply', hint: '先让 B 作用，再让 A 作用，看最终矩阵怎样等于 AB' },
            intuition: 'A 和 B 不是两个数字相乘，而是两台机器串联。先让 B 处理向量，再把结果交给 A。',
            analogy: { title: '生活比喻', text: '先导航到地铁站（B），再坐地铁到学校（A）；AB 是一张“从家到学校”的合并路线图。' },
            geometry: { title: '几何画面', text: '先按 B 拉伸或旋转网格，再按 A 拉伸或旋转。最终网格的变化就是 AB。' },
            formula: {
              title: '数学语言',
              lines: ['(AB)x = A(Bx)', 'Cᵢⱼ = A 第 i 行 · B 第 j 列', '一般 AB ≠ BA'],
              note: '“先 B 后 A”对应 AB；写反了就是另一个变换。'
            },
            steps: [
              { title: '先 B', text: '把输入 x 送进 B，得到中间结果 Bx。' },
              { title: '再 A', text: '把 Bx 送进 A，得到 A(Bx)。' },
              { title: '合并', text: '存在一个矩阵 C，使 Cx = A(Bx)，这个 C 就是 AB。' }
            ],
            pitfall: '顺序不能换！AB 是先 B 后 A；BA 是先 A 后 B，通常不一样。',
            remember: 'AB = 先 B 后 A 的复合动作。',
            related: ['matrixTransform', 'inverse', 'transpose']
          },
          {
            id: 'transpose',
            section: 's2',
            title: '转置：把表格沿对角线翻面',
            kicker: '行变列，列变行',
            oneLine: '转置把第 i 行变成第 i 列，行列互换；矩阵的“形状”翻转，但信息还在。',
            keywords: ['转置', '行列互换', '对称矩阵', 'Aᵀ'],
            intuition: '把矩阵想成一张表，抓住左上到右下的对角线，像翻煎饼一样翻过去。',
            analogy: { title: '生活比喻', text: '像把一张写满字的表格，行标题和列标题交换位置。' },
            geometry: { title: '几何画面', text: '转置不是空间中的旋转；它是“换一种方式读同一张表”。对向量，行向量和列向量互换。' },
            formula: {
              title: '数学语言',
              lines: ['(Aᵀ)ᵢⱼ = Aⱼᵢ', '(AB)ᵀ = BᵀAᵀ', '(Aᵀ)ᵀ = A', 'A 对称 ⇔ Aᵀ = A'],
              note: '乘积转置要反序，和“脱外套”要从外往里一样。'
            },
            steps: [
              { title: '找对角线', text: '从左上到右下画一条线。' },
              { title: '交换两边', text: '第 i 行第 j 列的元素，搬到第 j 行第 i 列。' },
              { title: '检查形状', text: 'm×n 矩阵转置后变成 n×m。' }
            ],
            pitfall: '(AB)ᵀ 不是 AᵀBᵀ，顺序要反过来：BᵀAᵀ。',
            remember: '转置 = 行变列；乘积转置要反序。',
            related: ['matrixMultiply', 'dot']
          },
          {
            id: 'inverse',
            section: 's3',
            title: '逆矩阵：把变换倒放',
            kicker: '有“撤销键”，才叫可逆',
            oneLine: '如果 A 把 x 送到 y，那么 A⁻¹ 把 y 送回 x；只有 det A ≠ 0（信息没丢）时才存在。',
            keywords: ['逆矩阵', '可逆', '撤销', '伴随矩阵'],
            anim: { key: 'inverse', hint: '看 A 把网格拉斜，A⁻¹ 怎样把它完整地还原回去' },
            intuition: '逆矩阵就是撤销键。先拉伸再压缩、先旋转再反转，网格回到原样。',
            analogy: { title: '生活比喻', text: '像录像倒放：动作完全相反，最后回到起点。' },
            geometry: { title: '几何画面', text: 'A 把单位正方形变成平行四边形，A⁻¹ 再把它变回单位正方形。det = 0 时空间已被压扁，回不去。' },
            formula: {
              title: '数学语言',
              lines: ['A A⁻¹ = A⁻¹ A = I', 'A⁻¹ = (1/det A) · [ d  −b ; −c  a ]', 'det A ≠ 0 ⇔ A 可逆'],
              note: '二阶逆矩阵口诀：主对角线互换，副对角线变号，再除以行列式。'
            },
            steps: [
              { title: '判断', text: '先算 det A；等于 0 就直接判定不可逆。' },
              { title: '构造', text: '二阶用伴随矩阵公式；高阶用初等行变换 [A|I] → [I|A⁻¹]。' },
              { title: '验证', text: '乘一下，看是否等于单位矩阵 I。' }
            ],
            pitfall: '逆矩阵不是把每个元素取倒数；那是逐元素取倒数，不是矩阵逆。',
            remember: '逆矩阵 = 变换的倒放；det ≠ 0 才有。',
            related: ['collapse', 'matrixMultiply', 'cramer']
          },
          {
            id: 'cramer',
            section: 's4',
            title: '克拉默法则：用面积比直接求解',
            kicker: '把“配方比例”写成行列式比值',
            oneLine: '方程组的解 xⱼ = det(Aⱼ) / det(A)：把第 j 列换成 b，看面积（体积）扩大了多少倍。',
            keywords: ['克拉默法则', '行列式', '解方程', '面积比'],
            anim: { key: 'cramer', hint: '看两条直线交点，以及替换列后面积比怎样给出 x 和 y' },
            intuition: '解方程 Ax = b，就是问：要用 A 的列向量拼出 b，各需要多少份？克拉默法则用行列式把这个“份数”写成面积比。',
            analogy: { title: '生活比喻', text: '像调颜料：已知两种基色能调出目标色，问各放几勺。面积比就是配方比例。' },
            geometry: { title: '几何画面', text: '二维中，det(A) 是两列张成的面积；det(Aⱼ) 是把第 j 列换成 b 后的面积。比值就是系数。' },
            formula: {
              title: '数学语言',
              lines: ['xⱼ = det(Aⱼ) / det(A)', 'Aⱼ：把 A 的第 j 列换成 b', '前提：det A ≠ 0'],
              note: '克拉默法则适合“方程个数 = 未知数个数”且 det A ≠ 0 的情形。'
            },
            steps: [
              { title: '算总地盘', text: '先算 det A，它必须不为 0。' },
              { title: '换列', text: '求 x₁ 时把第一列换成 b；求 x₂ 时换第二列。' },
              { title: '做比值', text: '每个未知数 = 新行列式 / 原行列式。' }
            ],
            pitfall: '克拉默法则只适用于方阵且 det A ≠ 0；计算量大，实际解题通常用消元。',
            remember: 'xⱼ = 换列后的行列式 ÷ 原行列式。',
            related: ['det2', 'inverse', 'gauss']
          },
          {
            id: 'block',
            section: 's5',
            title: '分块矩阵：把大矩阵当小矩阵',
            kicker: '切块阅读，降维思考',
            oneLine: '把矩阵切成若干块，块与块之间可以像普通矩阵一样相加、相乘——只要形状对得上。',
            keywords: ['分块矩阵', '块乘法', '矩阵运算', '降维'],
            intuition: '像整理行李箱：把衣服按格子分装，每个格子是一个“块”。大矩阵的运算可以按块进行。',
            analogy: { title: '生活比喻', text: '像 Excel 的分组：把一片单元格看成一个大单元格。' },
            geometry: { title: '几何画面', text: '分块不改变矩阵本身，只是换一种“阅读方式”，让高维问题看起来像低维问题。' },
            formula: {
              title: '数学语言',
              lines: ['[A B; C D] · [X; Y] = [AX + BY; CX + DY]', '', '分块乘法要求内块尺寸匹配', '分块加法要求对应块同型'],
              note: '分块矩阵的运算规则和普通矩阵一样，只是“元素”换成了块。'
            },
            steps: [
              { title: '划线', text: '按行、按列把矩阵切成若干块。' },
              { title: '看尺寸', text: '确认参与运算的块能相加、能相乘。' },
              { title: '按块算', text: '把每个块当成一个数，套用普通矩阵运算法则。' }
            ],
            pitfall: '分块相乘时块的顺序不能乱；不是所有分块都能直接相乘。',
            remember: '分块 = 把矩阵当“块的矩阵”，规则不变，尺寸要先对上。',
            related: ['matrixMultiply', 'transpose']
          }
        ]
      },
      {
        id: 'ch3',
        no: '03',
        title: '初等变换与线性方程组',
        en: 'Elimination & Systems',
        glyph: '⇄',
        color: '#0F766E',
        soft: '#DFF3EE',
        subtitle: '用“变形”把方程组变简单',
        intro: '这一章是解方程的主战场：用初等变换把矩阵化简，用秩判断信息量，用解的结构看清所有答案。',
        sections: [
          { id: 's1', label: '§1', title: '矩阵的初等变换', summary: '三种不改变解的行变换，以及高斯消元。' },
          { id: 's2', label: '§2', title: '矩阵的秩', summary: '矩阵里真正独立的方向有几个。' },
          { id: 's3', label: '§3', title: '线性方程组的解', summary: '有解/无解/无穷多解，以及解的结构。' }
        ],
        concepts: [
          {
            id: 'rowOps',
            section: 's1',
            title: '初等行变换：方程组的等价变形',
            kicker: '只换说法，不换解',
            oneLine: '交换两行、某行乘非零数、某行加另一行的倍数——这三种操作不改变方程组的解。',
            keywords: ['初等行变换', '等价', '方程组', '行操作'],
            anim: { key: 'rowOps', hint: '看三种行变换怎样作用在矩阵上，而两条直线的交点始终不动' },
            intuition: '解方程组时，你可以把方程交换、整体放大、或者把两个方程相减。这些都是在“换一种说法”，解集不变。',
            analogy: { title: '生活比喻', text: '像整理方程：把同一句话换个顺序、换个倍数，意思不变。' },
            geometry: { title: '几何画面', text: '两条直线交换位置、同一条线拉伸、用一条线去“推”另一条线，交点都不动。' },
            formula: {
              title: '数学语言',
              lines: ['rᵢ ↔ rⱼ', 'rᵢ ← k rᵢ  (k ≠ 0)', 'rᵢ ← rᵢ + k rⱼ'],
              note: '只能对行做；对列做会改变未知量的对应关系。'
            },
            steps: [
              { title: '选主元', text: '找一列，选一个非零元作为主元。' },
              { title: '消下方', text: '用主元行把下面各行的同列元素消成 0。' },
              { title: '往下走', text: '换到下一列、下一行，重复直到阶梯形。' }
            ],
            pitfall: '行变换不改变解，但列变换通常会改变解；别把两者混用。',
            remember: '三种行变换 = 方程组的等价改写，解集不变。',
            related: ['gauss', 'rank']
          },
          {
            id: 'gauss',
            section: 's1',
            title: '高斯消元：一步步露出答案',
            kicker: '先消元，再回代',
            oneLine: '用初等行变换把增广矩阵化成阶梯形，再从下往上回代，就能解出方程组。',
            keywords: ['高斯消元', '阶梯形', '回代', '增广矩阵'],
            anim: { key: 'gauss', hint: '跟着主元走：先消第一列，再消第二列，最后回代出解' },
            intuition: '消元像剥洋葱：先消掉下面的未知量，让最后一行只剩一个未知量，再一层层往回代。',
            analogy: { title: '生活比喻', text: '像解谜题：先确定最后一个数字，再倒推前面的。' },
            geometry: { title: '几何画面', text: '三个方程是三个平面；消元把平面“旋转”成更容易看的形式，交点不变。' },
            formula: {
              title: '数学语言',
              lines: ['[A | b] → 行阶梯形 → 行最简形', '主元：每行第一个非零元', '回代：从最后一行往上解'],
              note: '主元所在的列对应“受约束”的未知量；没有主元的列对应自由变量。'
            },
            steps: [
              { title: '写增广矩阵', text: '把系数和常数项放在一起。' },
              { title: '向下消元', text: '用主元把下方同列元素变成 0。' },
              { title: '向上回代', text: '从最后一个主元开始，逐个解出未知量。' }
            ],
            pitfall: '消元时别把“行”和“列”搞混；主元列对应未知量。',
            remember: '高斯消元 = 行变换化阶梯形 + 回代。',
            related: ['rowOps', 'rank', 'consistency']
          },
          {
            id: 'rank',
            section: 's2',
            title: '矩阵的秩：变换后还剩几维',
            kicker: '有效信息的维度',
            oneLine: '秩 = 矩阵列向量张成空间的维数 = 变换后输出空间的维数 = 阶梯形中非零行的数量。',
            keywords: ['秩', 'rank', '列空间', '维数'],
            anim: { key: 'rank', hint: '看矩阵把平面压成平面、直线或原点时，秩怎样变化' },
            intuition: '矩阵把输入空间送出去，有些方向被压扁了。秩告诉你：输出里还有几个独立方向。',
            analogy: { title: '生活比喻', text: '像投影仪：三维物体投到墙上只剩二维，秩就是墙上图像的有效维度。' },
            geometry: { title: '几何画面', text: '秩 2：平面到平面，信息完整；秩 1：整个平面被压成一条线；秩 0：全压到原点。' },
            formula: {
              title: '数学语言',
              lines: ['rank(A) = dim Col(A)', 'rank(A) = 行阶梯形的非零行数', 'rank(A) ≤ min(m, n)', 'rank(A) + dim N(A) = n'],
              note: '最后一条叫“秩—零化度定理”，把输出维度和被压没的维度联系起来。'
            },
            steps: [
              { title: '化阶梯形', text: '用初等行变换把矩阵化成行阶梯形。' },
              { title: '数非零行', text: '非零行的数量就是秩。' },
              { title: '读几何', text: '秩是输出空间的维数，也是独立列向量的最大个数。' }
            ],
            pitfall: '秩不是矩阵里非零元素的个数；一行全是 0 才减少秩。',
            remember: '秩 = 变换后还剩几个独立方向。',
            related: ['collapse', 'vectorRank', 'consistency', 'nullspace']
          },
          {
            id: 'consistency',
            section: 's3',
            title: '方程组有解吗：b 在不在列空间里',
            kicker: '能不能用列向量拼出 b',
            oneLine: 'Ax = b 有解 ⇔ b 能写成 A 的列向量的线性组合 ⇔ rank(A) = rank(A|b)。',
            keywords: ['有解', '无解', '列空间', '增广矩阵'],
            anim: { key: 'consistency', hint: '看目标 b 落在列空间内还是外面，残差怎样出现' },
            intuition: 'A 的列向量像一套积木，b 是目标。能不能拼出 b，决定方程有没有解。',
            analogy: { title: '生活比喻', text: '像用固定几种颜料调目标色；调不出来，就是“无解”。' },
            geometry: { title: '几何画面', text: '二维中，两列张成平面（通常整个平面），b 在平面内就有解；三列共面时，b 跑出平面就无解。' },
            formula: {
              title: '数学语言',
              lines: ['Ax = b 有解 ⇔ b ∈ Col(A)', '⇔ rank(A) = rank(A|b)', '', '无解时：rank(A) < rank(A|b)'],
              note: '增广矩阵的秩更大，说明 b 引入了新的独立方向，方程组无解。'
            },
            steps: [
              { title: '看列空间', text: 'A 的列向量能张成多大的空间？' },
              { title: '看 b', text: 'b 在不在这片空间里？' },
              { title: '比秩', text: '算 rank(A) 和 rank(A|b)，相等就有解。' }
            ],
            pitfall: '无解不是“算错了”，而是 b 真的在列空间外面。',
            remember: '有解 ⇔ b 在列空间里 ⇔ 两个秩相等。',
            related: ['rank', 'solutionStructure', 'homogeneous']
          },
          {
            id: 'homogeneous',
            section: 's3',
            title: '齐次方程组：零解与“挤在一起”',
            kicker: '有没有非零方向被压到原点',
            oneLine: 'Ax = 0 永远有零解；有非零解 ⇔ 列向量线性相关 ⇔ rank(A) < 未知数个数。',
            keywords: ['齐次方程组', '零解', '非零解', '零空间'],
            anim: { key: 'homogeneous', hint: '看两列逐渐共线时，被压到原点的非零方向怎样出现' },
            intuition: '齐次方程问的是：有没有一个非零向量，被 A 压到原点？如果有，说明 A 把某个方向压没了。',
            analogy: { title: '生活比喻', text: '像风吹过：大多数东西被吹走，但总有一个方向上的旗子纹丝不动——那就是零空间。' },
            geometry: { title: '几何画面', text: '二维中，det A = 0 时两列共线，整个平面被压成一条线，有一条非零方向被压到原点。' },
            formula: {
              title: '数学语言',
              lines: ['Ax = 0 总有 x = 0', '非零解 ⇔ rank(A) < n', '解空间维数 = n − rank(A)'],
              note: '“有零解”永远成立；“只有零解”才要求 rank(A) = n。'
            },
            steps: [
              { title: '写矩阵', text: '齐次方程组的增广列全是 0，可以只写系数矩阵。' },
              { title: '化阶梯形', text: '找主元和自由变量。' },
              { title: '写通解', text: '自由变量取参数，得到非零解。' }
            ],
            pitfall: '“有零解”不是“只有零解”；前者永远成立，后者要求 rank = n。',
            remember: '齐次方程：零解白送；非零解看秩够不够。',
            related: ['nullspace', 'consistency', 'dependence']
          },
          {
            id: 'solutionStructure',
            section: 's3',
            title: '解的结构：特解 + 齐次通解',
            kicker: '先找一个落脚点，再沿“隐形方向”走',
            oneLine: '非齐次方程组的全部解 = 一个特解 + 齐次方程组的全部解。',
            keywords: ['特解', '通解', '基础解系', '解结构'],
            anim: { key: 'solutionStructure', hint: '看一条不过原点的解集直线，怎样由特解加上零空间方向得到' },
            intuition: '先找到任意一个能满足方程的落脚点，再沿着“不影响 b”的方向任意走。',
            analogy: { title: '生活比喻', text: '像在一个斜面上找所有海拔相同的点：先找到一个，再沿着等高线走。' },
            geometry: { title: '几何画面', text: 'Ax = b 的解集是一条不过原点的直线/平面；Ax = 0 的解集是过原点的平行直线/平面。' },
            formula: {
              title: '数学语言',
              lines: ['x = xₚ + xₕ', 'A xₚ = b，A xₕ = 0', '通解 = 特解 + 基础解系的线性组合'],
              note: '特解不唯一，但“特解 + 齐次通解”能覆盖全部解。'
            },
            steps: [
              { title: '求特解', text: '令自由变量全为 0，解出一个满足 Ax = b 的点。' },
              { title: '求齐次解', text: '解 Ax = 0，得到基础解系。' },
              { title: '相加', text: '特解加上齐次通解，就是全部解。' }
            ],
            pitfall: '特解不是唯一的；但“特解 + 齐次通解”能覆盖全部解。',
            remember: '非齐次通解 = 一个特解 + 齐次通解。',
            related: ['homogeneous', 'nullspace', 'consistency']
          }
        ]
      },
      {
        id: 'ch4',
        no: '04',
        title: '向量组的线性相关性',
        en: 'Vector Sets',
        glyph: '∿',
        color: '#86198F',
        soft: '#F6E5F7',
        subtitle: '向量是积木，相关性是“有没有多余的”',
        intro: '向量组是线性代数的积木箱。线性组合是拼装，线性相关是多余，秩是最少需要几块积木，基是一套标准积木。',
        sections: [
          { id: 's1', label: '§1', title: '向量组及其线性组合', summary: '用向量组拼出目标，理解张成空间。' },
          { id: 's2', label: '§2', title: '向量组的线性相关性', summary: '有没有一个向量是“多余”的。' },
          { id: 's3', label: '§3', title: '向量组的秩', summary: '最多能挑出几个线性无关的向量。' },
          { id: 's4', label: '§4', title: '向量空间', summary: '给空间选一组基，用坐标描述抽象向量。' },
          { id: 's5', label: '§5', title: '线性方程组的解的结构', summary: '零空间、基础解系与通解。' }
        ],
        concepts: [
          {
            id: 'linearCombo',
            section: 's1',
            title: '线性组合：用积木拼向量',
            kicker: '配方，而不是变魔术',
            oneLine: '向量 b 是 a₁,…,aₙ 的线性组合，就是存在系数，使 b = x₁a₁ + … + xₙaₙ。',
            keywords: ['线性组合', '系数', '配方', '向量'],
            anim: { key: 'linearCombo', hint: '拖动系数，看两个向量怎样拼出目标向量 b' },
            intuition: '把每个向量看成一种积木，系数是使用数量。线性组合就是按配方拼出一个新向量。',
            analogy: { title: '生活比喻', text: '像用几种基本颜料调色：红、黄、蓝是向量，比例是系数，目标色是 b。' },
            geometry: { title: '几何画面', text: '两个不共线向量可以拼出平面上的任意点；共线时只能拼出同一条直线。' },
            formula: {
              title: '数学语言',
              lines: ['b = x₁a₁ + x₂a₂ + … + xₙaₙ', '等价于 Ax = b', 'A 的列是 a₁, …, aₙ'],
              note: '系数可以为负、为零；“组合”不要求只用正数。'
            },
            steps: [
              { title: '看积木', text: '确认有哪些基向量可用。' },
              { title: '定系数', text: '每个向量前面乘一个数，表示用多少份。' },
              { title: '相加', text: '把所有份量加起来，得到目标向量。' }
            ],
            pitfall: '系数可以为负、为零；“组合”不要求只用正数。',
            remember: '线性组合 = 每个向量乘一个系数，再加起来。',
            related: ['span', 'dependence']
          },
          {
            id: 'span',
            section: 's1',
            title: '张成空间：所有拼法的集合',
            kicker: '能到达的所有地方',
            oneLine: '向量组的所有线性组合组成一个空间，叫它们张成的空间。',
            keywords: ['张成', 'span', '空间', '线性组合'],
            anim: { key: 'span', hint: '一个向量张成直线，加入第二个不共线向量后铺满整个平面' },
            intuition: '一个向量只能张成一条线；两个不共线向量能张成整个平面；三个不共面向量能张成三维空间。',
            analogy: { title: '生活比喻', text: '像用两种颜色的灯光照墙：一盏灯照出一条光带，两盏不同角度的灯照亮整个墙面。' },
            geometry: { title: '几何画面', text: 'Span 是“能到达的所有地方”。增加向量，张成空间只会变大或不变，不会缩小。' },
            formula: {
              title: '数学语言',
              lines: ['Span(a₁,…,aₙ) = {x₁a₁ + … + xₙaₙ}', 'dim Span = 向量组的秩'],
              note: '“张成”描述的是集合，不是某一个向量。'
            },
            steps: [
              { title: '一个向量', text: '只能沿它的方向来回走，张成一条直线。' },
              { title: '两个向量', text: '不共线时，两个方向组合能铺满平面。' },
              { title: '更多向量', text: '如果新向量落在已有空间里，张成空间不变。' }
            ],
            pitfall: '向量多不代表张成空间大；多出来的向量可能落在已有空间里。',
            remember: '张成空间 = 所有线性组合能到达的地方。',
            related: ['linearCombo', 'basis', 'dependence']
          },
          {
            id: 'dependence',
            section: 's2',
            title: '线性相关：队伍里有没有“多余的人”',
            kicker: '去掉它，空间不变',
            oneLine: '如果其中一个向量能由其余向量线性表示，这组向量就线性相关；否则线性无关。',
            keywords: ['线性相关', '线性无关', '多余', '表示'],
            anim: { key: 'dependence', hint: '看第三个向量落在前两个张成的平面里，去掉它空间不变' },
            intuition: '相关不是“有关系”，而是“有人是多余的”。去掉它，张成空间不变。',
            analogy: { title: '生活比喻', text: '像三个人抬东西，其中一个人的力气完全能由另外两人合成，他就是多余的。' },
            geometry: { title: '几何画面', text: '两个向量共线 → 相关；三个向量共面 → 相关；三维中三个不共面向量 → 无关。' },
            formula: {
              title: '数学语言',
              lines: ['存在不全为 0 的 x，使 x₁a₁+…+xₙaₙ = 0', '⇔ 至少一个向量可由其余表示', '⇔ 齐次方程 Ax = 0 有非零解'],
              note: '“线性相关”不是“向量之间有关系”，而是“存在非平凡的零组合”。'
            },
            steps: [
              { title: '试着表示', text: '看某个向量能不能写成其余向量的组合。' },
              { title: '解齐次方程', text: '把向量当列，解 Ax = 0。' },
              { title: '看非零解', text: '有非零解就相关，只有零解就无关。' }
            ],
            pitfall: '含零向量的向量组一定相关；但相关不一定含零向量。',
            remember: '相关 = 有人多余；无关 = 谁都不能少。',
            related: ['span', 'vectorRank', 'homogeneous']
          },
          {
            id: 'vectorRank',
            section: 's3',
            title: '向量组的秩：最多有几个独立方向',
            kicker: '真正的“声部数”',
            oneLine: '向量组的秩 = 极大线性无关组中向量的个数 = 张成空间的维数。',
            keywords: ['向量组的秩', '极大无关组', '独立方向', '维数'],
            anim: { key: 'vectorRank', hint: '看四个向量中哪些是多余的，最后留下几个独立方向' },
            intuition: '一队向量里，真正提供新方向的有几个？秩就是这个数。',
            analogy: { title: '生活比喻', text: '像一支乐队：不管有多少人，真正独立的声音只有几种；秩就是声部数。' },
            geometry: { title: '几何画面', text: '平面上的三个向量，秩最多 2；三维空间中的四个向量，秩最多 3。' },
            formula: {
              title: '数学语言',
              lines: ['rank(α₁,…,αₙ) = dim Span(α₁,…,αₙ)', '= 矩阵的列秩', '= 行阶梯形的非零行数'],
              note: '极大无关组不唯一，但所含向量个数唯一，就是秩。'
            },
            steps: [
              { title: '排成矩阵', text: '把向量按列排成矩阵。' },
              { title: '化阶梯形', text: '数非零行，得到秩。' },
              { title: '找主元列', text: '主元列对应的原向量构成一个极大无关组。' }
            ],
            pitfall: '秩不是向量个数；重复、成比例的向量不增加秩。',
            remember: '向量组的秩 = 最少需要几块积木，才能张成同样的空间。',
            related: ['rank', 'basis', 'dependence']
          },
          {
            id: 'basis',
            section: 's4',
            title: '向量空间与基：给空间选一套坐标',
            kicker: '基 = 空间的坐标系',
            oneLine: '基是一组线性无关、又能张成整个空间的向量；选好基，空间里的每个向量就有一组唯一坐标。',
            keywords: ['向量空间', '基', '坐标', '维数'],
            anim: { key: 'basis', hint: '同一个点，换一套斜着的基，坐标数字怎样改变' },
            intuition: '基就是空间的“坐标系”。同一个点，换一套基，坐标数字会变，但点本身不动。',
            analogy: { title: '生活比喻', text: '像用“东南西北”还是“前后左右”描述方向：说法不同，方向是同一个。' },
            geometry: { title: '几何画面', text: '标准基 e₁,e₂ 是横竖两把尺子；斜着的两个向量也能当基，只是网格变斜了。' },
            formula: {
              title: '数学语言',
              lines: ['V = Span(α₁,…,αₙ)', 'α₁,…,αₙ 线性无关', 'x = x₁α₁ + … + xₙαₙ（坐标唯一）'],
              note: '“张成空间”和“线性无关”两个条件缺一不可。'
            },
            steps: [
              { title: '能张成', text: '空间里每个向量都能由这组向量表示。' },
              { title: '不冗余', text: '这组向量线性无关，没有多余的人。' },
              { title: '读坐标', text: '表示系数就是该向量在这组基下的坐标。' }
            ],
            pitfall: '基不唯一；“张成空间”和“线性无关”两个条件缺一不可。',
            remember: '基 = 能张成整个空间的一组“不冗余”的向量。',
            related: ['span', 'coordinates', 'basisChange']
          },
          {
            id: 'nullspace',
            section: 's5',
            title: '基础解系：齐次解空间的“最小积木”',
            kicker: '被 A 完全“看不见”的方向',
            oneLine: '齐次方程组 Ax = 0 的全部解构成零空间；基础解系是它的一组基，解的个数是 n − rank(A)。',
            keywords: ['基础解系', '零空间', '通解', '维数'],
            anim: { key: 'nullspace', hint: '看三维空间被压成平面后，被压到原点的那条“隐形直线”' },
            intuition: '零空间是被 A 压到原点的所有方向。基础解系就是这些方向里最精简的一套。',
            analogy: { title: '生活比喻', text: '像找所有“隐形”的方向：沿着这些方向走，A 完全看不见你。' },
            geometry: { title: '几何画面', text: 'rank 2 的 3×3 矩阵把三维压成二维，被压没的是一条线；基础解系就是这条线的方向。' },
            formula: {
              title: '数学语言',
              lines: ['N(A) = {x | Ax = 0}', 'dim N(A) = n − rank(A)', '通解 = c₁ξ₁ + … + cₖξₖ'],
              note: '基础解系不唯一；但所含向量个数固定，就是 n − rank(A)。'
            },
            steps: [
              { title: '化阶梯形', text: '找主元列和自由变量。' },
              { title: '令自由变量', text: '每次让一个自由变量为 1，其余为 0。' },
              { title: '解出主元', text: '得到一组基础解系，张成整个零空间。' }
            ],
            pitfall: '基础解系不唯一；但所含向量个数固定，就是 n − rank(A)。',
            remember: '零空间 = 被压到原点的方向；基础解系 = 它的基。',
            related: ['homogeneous', 'solutionStructure', 'basis']
          }
        ]
      },
      {
        id: 'ch5',
        no: '05',
        title: '相似矩阵及二次型',
        en: 'Eigen & Quadratic Forms',
        glyph: '◐',
        color: '#B45309',
        soft: '#FBEFD5',
        subtitle: '找到矩阵的“骨架”和曲面的“主轴”',
        intro: '这一章从方向和形状看矩阵：特征向量是不被转向的方向，二次型是戴着矩阵这副眼镜看到的曲面。',
        sections: [
          { id: 's1', label: '§1', title: '向量的内积、长度及正交性', summary: '用投影和夹角度量向量。' },
          { id: 's2', label: '§2', title: '方阵的特征值与特征向量', summary: '变换中方向不变的特殊向量。' },
          { id: 's3', label: '§3', title: '相似矩阵', summary: '同一个变换在不同基下的矩阵。' },
          { id: 's4', label: '§4', title: '对称矩阵的对角化', summary: '正交特征向量把对称矩阵转成对角形。' },
          { id: 's5', label: '§5', title: '二次型及其标准形', summary: '用矩阵描述二次曲面，并用特征值分类。' },
          { id: 's6', label: '§6', title: '用配方法化二次型成标准形', summary: '通过配方消掉交叉项。' },
          { id: 's7', label: '§7', title: '正定二次型', summary: '所有方向都向上的“碗”。' }
        ],
        concepts: [
          {
            id: 'dot',
            section: 's1',
            title: '内积与正交：投影、夹角、垂直',
            kicker: '两个箭头，变成一个数',
            oneLine: '内积 a·b = |a||b|cosθ，衡量两个向量有多“同向”；内积为 0 就是垂直。',
            keywords: ['内积', '点积', '投影', '正交'],
            anim: { key: 'dot', hint: '看 b 在 a 上的投影，以及夹角变化时内积怎样由正变负' },
            intuition: '内积把两个箭头变成一个数：正数表示大致同向，负数表示反向，0 表示毫无“同向分量”。',
            analogy: { title: '生活比喻', text: '像两个人拉车：方向越一致，合力越大；完全垂直时，谁也帮不上谁。' },
            geometry: { title: '几何画面', text: 'b 在 a 上的投影长度是 |b|cosθ；内积 = |a| × 投影长度。' },
            formula: {
              title: '数学语言',
              lines: ['a·b = a₁b₁ + … + aₙbₙ', '= |a||b|cosθ', 'a⊥b ⇔ a·b = 0'],
              note: '内积是数，不是向量；投影是向量。'
            },
            steps: [
              { title: '对应相乘', text: '把两个向量对应分量相乘。' },
              { title: '全部相加', text: '乘积之和就是内积。' },
              { title: '读符号', text: '正同向、负反向、零垂直。' }
            ],
            pitfall: '内积是数，不是向量；投影是向量。',
            remember: '内积 = 同向程度的度量；为 0 就垂直。',
            related: ['transpose', 'diagonalize']
          },
          {
            id: 'eigen',
            section: 's2',
            title: '特征值与特征向量：变换中不转向的方向',
            kicker: '矩阵的“骨架方向”',
            oneLine: '如果 Av = λv，v 就是特征向量：矩阵只把它拉长或缩短 λ 倍，不改变方向。',
            keywords: ['特征值', '特征向量', '不变方向', '特征方程'],
            anim: { key: 'eigen', hint: '看网格变换中，两条特殊直线上的箭头只伸缩、不转向' },
            intuition: '大多数箭头被矩阵扭转，但总有几条“特殊方向”只被拉伸。找到它们，就看懂了矩阵的骨架。',
            analogy: { title: '生活比喻', text: '像旋转一个地球仪：大多数点都移动了，但南北极轴上的点只在原地或反向。' },
            geometry: { title: '几何画面', text: '网格变换中，特征向量所在直线保持不动（可能反向），λ 是伸缩倍数。' },
            formula: {
              title: '数学语言',
              lines: ['Av = λv  (v ≠ 0)', 'det(A − λI) = 0（特征方程）', 'λ 可为负、可为 0'],
              note: '特征向量不能是零向量；λ = 0 意味着这个方向被压到原点。'
            },
            steps: [
              { title: '移项', text: '把 Av = λv 写成 (A − λI)v = 0。' },
              { title: '求 λ', text: '令 det(A − λI) = 0，解出特征值。' },
              { title: '求 v', text: '把每个 λ 代回，解齐次方程，得到特征向量。' }
            ],
            pitfall: '特征向量不能是零向量；λ = 0 意味着这个方向被压到原点。',
            remember: '特征向量 = 变换中不转向的方向；λ = 伸缩倍数。',
            related: ['diagonalize', 'similar', 'positiveDefinite']
          },
          {
            id: 'similar',
            section: 's3',
            title: '相似矩阵：同一动作的不同“视角”',
            kicker: '换机位，不换舞步',
            oneLine: 'A 与 B 相似，如果存在可逆 P，使 B = P⁻¹AP；它们是同一个线性变换在两套基下的矩阵。',
            keywords: ['相似矩阵', '过渡矩阵', '不变量', 'P⁻¹AP'],
            intuition: '同一个动作，用不同的坐标系记录，矩阵长得很不一样，但特征值、行列式、秩这些“本质”不变。',
            analogy: { title: '生活比喻', text: '同一段舞蹈，用正面机位和侧面机位拍，画面不同，舞步是同一套。' },
            geometry: { title: '几何画面', text: 'P 是换坐标的翻译器：先换到另一套基，做 A，再换回来。' },
            formula: {
              title: '数学语言',
              lines: ['B = P⁻¹AP', '相似 ⇒ 特征值相同、det 相同、秩相同', '相似 ⇔ 同一个线性变换在不同基下'],
              note: '相似不是相等；P⁻¹AP 通常和 A 长得完全不同。'
            },
            steps: [
              { title: '选新基', text: '用可逆矩阵 P 的列作为新基。' },
              { title: '翻译', text: 'P⁻¹ 把新坐标翻译成旧坐标。' },
              { title: '记录', text: '在新基下做同一个变换，矩阵就是 P⁻¹AP。' }
            ],
            pitfall: '相似不是相等；P⁻¹AP 通常和 A 长得完全不同。',
            remember: '相似 = 同一个变换，换了一套坐标。',
            related: ['eigen', 'diagonalize', 'basisChange']
          },
          {
            id: 'diagonalize',
            section: 's4',
            title: '对称矩阵对角化：转到特征方向上看',
            kicker: '把椭圆转正',
            oneLine: '实对称矩阵一定能找到一组正交的特征向量，使它相似于对角矩阵：QᵀAQ = Λ。',
            keywords: ['对称矩阵', '正交对角化', '特征向量', 'QᵀAQ'],
            anim: { key: 'diagonalize', hint: '看椭圆的长短轴怎样转到横竖方向，矩阵怎样变成对角形' },
            intuition: '对称矩阵的“骨架”是互相垂直的特征方向。转到这些方向上，矩阵就只剩对角线上的伸缩。',
            analogy: { title: '生活比喻', text: '像把一张斜着的椭圆照片转正：转正后，长短轴分别落在横竖方向上。' },
            geometry: { title: '几何画面', text: '对称矩阵把单位圆变成椭圆；椭圆的长短轴就是特征向量方向，轴长是 |λ|。' },
            formula: {
              title: '数学语言',
              lines: ['A = QΛQᵀ', 'QᵀQ = I', 'Λ = diag(λ₁,…,λₙ)'],
              note: '不是所有矩阵都能正交对角化；实对称矩阵一定可以。'
            },
            steps: [
              { title: '求特征值', text: '解特征方程，得到全部 λ。' },
              { title: '求特征向量', text: '对称矩阵不同特征值对应的特征向量自动正交。' },
              { title: '单位化', text: '把特征向量单位化，按列排成 Q。' }
            ],
            pitfall: '不是所有矩阵都能正交对角化；实对称矩阵一定可以。',
            remember: '实对称矩阵 = 一定能被正交矩阵转成对角形。',
            related: ['eigen', 'quadratic', 'positiveDefinite']
          },
          {
            id: 'quadratic',
            section: 's5',
            title: '二次型：把二次式看成一张曲面',
            kicker: '戴着矩阵眼镜看形状',
            oneLine: '二次型 xᵀAx 是一个只含二次项的“弯曲尺子”；A 对称，决定曲面的形状。',
            keywords: ['二次型', '标准形', '圆锥曲线', '矩阵表示'],
            anim: { key: 'quadratic', hint: '看 xᵀAx = 1 的等高线怎样随矩阵变化，变成椭圆或双曲线' },
            intuition: '把 x 看成输入，xᵀAx 看成输出高度。不同的 A，会得到碗、山峰、马鞍或圆柱面。',
            analogy: { title: '生活比喻', text: '像戴上一副特殊眼镜：同样一个圆，透过 A 看，会变成椭圆、双曲线或两条直线。' },
            geometry: { title: '几何画面', text: 'xᵀAx = 1 的等高线是圆锥曲线；特征值的正负决定它是椭圆、双曲线还是抛物线型。' },
            formula: {
              title: '数学语言',
              lines: ['f(x) = xᵀAx', 'A = Aᵀ', 'xᵀAx = 1 的形状由特征值决定'],
              note: '交叉项系数要除以 2 再填进矩阵；这样 A 才是对称的。'
            },
            steps: [
              { title: '写矩阵', text: '平方项系数放对角线，交叉项系数除以 2 放两边。' },
              { title: '求特征值', text: '特征值的正负决定曲面的类型。' },
              { title: '看形状', text: '全正椭圆、全负椭圆、有正有负双曲线。' }
            ],
            pitfall: '二次型的矩阵必须对称；交叉项系数要除以 2 再填进矩阵。',
            remember: '二次型 = 二次曲面的矩阵身份证。',
            related: ['diagonalize', 'positiveDefinite', 'completeSquare']
          },
          {
            id: 'completeSquare',
            section: 's6',
            title: '配方法：消掉交叉项',
            kicker: '把拧巴的衣服抖平',
            oneLine: '通过配方，把二次型化成只含平方项的标准形；本质上是在做一次可逆的坐标变换。',
            keywords: ['配方法', '标准形', '坐标变换', '交叉项'],
            anim: { key: 'completeSquare', hint: '看交叉项怎样被“吸收”进平方项，斜椭圆怎样转正' },
            intuition: '交叉项 xy 让人看不清形状。配方就像把斜着的椭圆转正，让变量不再互相纠缠。',
            analogy: { title: '生活比喻', text: '像把一件拧巴的衣服抖平：东西没变，只是换了个摆放方式。' },
            geometry: { title: '几何画面', text: '配方对应坐标变换，把斜的圆锥曲线转成标准位置。' },
            formula: {
              title: '数学语言',
              lines: ['f = x² + 2xy + 2y²', '  = (x + y)² + y²', '令 u = x + y，v = y', 'f = u² + v²'],
              note: '换元 u=x+y、v=y 是可逆的；先拆出完全平方，再换变量，交叉项就消失了。'
            },
            steps: [
              { title: '找交叉项', text: '把含 x 的项聚成 x²+2xy，准备配成 (x+y)²。' },
              { title: '配平方', text: '把 2y² 拆成 y²+y²，其中一份 y² 参与配方，另一份留在外面。' },
              { title: '换变量', text: '令 u=x+y、v=y；这是可逆换元，交叉项消失，只剩 u²+v²。' }
            ],
            pitfall: '配方要保证变换可逆；不是随便把项丢掉。',
            remember: '配方 = 用可逆换元把交叉项消掉。',
            related: ['quadratic', 'diagonalize']
          },
          {
            id: 'positiveDefinite',
            section: 's7',
            title: '正定二次型：一只向上的碗',
            kicker: '除了原点，哪里都更高',
            oneLine: '对所有非零 x，都有 xᵀAx > 0，就叫正定；等价于所有特征值为正，曲面像一只向上的碗。',
            keywords: ['正定', '特征值', '顺序主子式', '碗'],
            anim: { key: 'positiveDefinite', hint: '看正定曲面像向上的碗，出现负特征值后变成马鞍' },
            intuition: '正定就是“除了原点，哪里都比 0 高”。没有下坡方向，原点是最低点。',
            analogy: { title: '生活比喻', text: '像一只碗，底部在原点，往哪个方向走都会升高。' },
            geometry: { title: '几何画面', text: '二维中，xᵀAx = 1 是椭圆；三维中，z = xᵀAx 是开口向上的碗。特征值有负，就会出现马鞍的下坡。' },
            formula: {
              title: '数学语言',
              lines: ['xᵀAx > 0  (x ≠ 0)', '⇔ 所有 λᵢ > 0', '⇔ 所有顺序主子式 > 0'],
              note: '正定要求对“所有非零 x”成立；只验证几个方向不够。'
            },
            steps: [
              { title: '看特征值', text: '全为正，就是正定。' },
              { title: '看主子式', text: '所有顺序主子式都大于 0，也可以判定。' },
              { title: '看曲面', text: '像一只碗，原点是最低点。' }
            ],
            pitfall: '正定要求对“所有非零 x”成立；只验证几个方向不够。',
            remember: '正定 = 所有方向都向上 = 所有特征值为正。',
            related: ['quadratic', 'diagonalize', 'eigen']
          }
        ]
      },
      {
        id: 'ch6',
        no: '06',
        title: '线性空间与线性变换',
        en: 'Abstract Spaces',
        glyph: '∞',
        color: '#334155',
        soft: '#E8EDF3',
        subtitle: '把“箭头”升级成任何能相加、能数乘的东西',
        intro: '最后一章把“箭头”升级成“抽象对象”：多项式、矩阵、函数都可以是向量。只要加法和数乘规则对，它们就能享受线性代数的一切。',
        sections: [
          { id: 's1', label: '§1', title: '线性空间的定义与性质', summary: '用八条运算律定义“向量”的通用舞台。' },
          { id: 's2', label: '§2', title: '维数、基与坐标', summary: '抽象对象也能编号，维数就是基的个数。' },
          { id: 's3', label: '§3', title: '基变换与坐标变换', summary: '换一套基，坐标怎样跟着变。' },
          { id: 's4', label: '§4', title: '线性变换', summary: '保持加法与数乘的机器。' },
          { id: 's5', label: '§5', title: '线性变换的矩阵表示式', summary: '把基的去向排成列，就得到矩阵。' }
        ],
        concepts: [
          {
            id: 'linearSpace',
            section: 's1',
            title: '线性空间：不是只有箭头才叫向量',
            kicker: '看规则，不看长相',
            oneLine: '只要一个集合定义了加法和数乘，并满足八条运算律，它的元素就可以叫“向量”。',
            keywords: ['线性空间', '八条公理', '封闭性', '抽象向量'],
            intuition: '向量不一定是箭头。多项式、矩阵、连续函数，只要能和数相乘、能相加，并且规则良好，都能组成线性空间。',
            analogy: { title: '生活比喻', text: '像“会员制俱乐部”：不看你长什么样，只看你是否遵守八条俱乐部规则。' },
            geometry: { title: '几何画面', text: '箭头空间是我们最熟悉的例子；多项式空间、矩阵空间是“换皮”的向量空间。' },
            formula: {
              title: '数学语言',
              lines: ['加法交换律、结合律、零元、负元', '数乘单位、结合律、两条分配律', '共八条，外加对加法和数乘封闭'],
              note: '“封闭”是门槛：运算结果必须还在集合里。'
            },
            steps: [
              { title: '看集合', text: '元素可以是箭头、多项式、矩阵或函数。' },
              { title: '看运算', text: '定义加法和数乘，并检查结果仍在集合内。' },
              { title: '看规则', text: '逐条验证八条运算律。' }
            ],
            pitfall: '不是随便一个集合都是线性空间；要对加法和数乘封闭，并满足八条律。',
            remember: '线性空间 = 一个对加法和数乘“封闭且守规矩”的集合。',
            related: ['coordinates', 'basis']
          },
          {
            id: 'coordinates',
            section: 's2',
            title: '维数、基与坐标：给抽象对象编号',
            kicker: '多项式也能有坐标',
            oneLine: '选一组基，空间里每个向量都能唯一写成基的线性组合；系数就是坐标。',
            keywords: ['维数', '基', '坐标', '同构'],
            anim: { key: 'coordinates', hint: '看多项式 3 + 2x + x² 怎样被拆成基 1、x、x² 的系数' },
            intuition: '基是空间的“坐标轴”。多项式 3 + 2x + x² 在基 {1, x, x²} 下的坐标就是 (3, 2, 1)。',
            analogy: { title: '生活比喻', text: '像给图书馆的书编号：书本身是内容，编号是坐标；换了编号系统，书没变。' },
            geometry: { title: '几何画面', text: '抽象空间和 ℝⁿ 通过坐标同构；维数就是基向量的个数。' },
            formula: {
              title: '数学语言',
              lines: ['α = x₁α₁ + … + xₙαₙ', '坐标向量 (x₁,…,xₙ)ᵀ', 'dim V = 基的个数'],
              note: '坐标依赖基；不谈基，坐标没有意义。'
            },
            steps: [
              { title: '选基', text: '找一组能张成空间且线性无关的向量。' },
              { title: '表示', text: '把目标向量写成基的线性组合。' },
              { title: '读系数', text: '系数按顺序排好，就是坐标。' }
            ],
            pitfall: '坐标依赖基；不谈基，坐标没有意义。',
            remember: '基是尺子，坐标是读数；换尺子，读数变。',
            related: ['basis', 'basisChange']
          },
          {
            id: 'basisChange',
            section: 's3',
            title: '基变换与坐标变换：换尺子，数字怎么变',
            kicker: '向量没动，是尺子换了',
            oneLine: '同一向量在两套基下的坐标满足 x = P y，其中 P 是从新基到旧基的过渡矩阵。',
            keywords: ['基变换', '坐标变换', '过渡矩阵', 'P⁻¹'],
            anim: { key: 'basisChange', hint: '看同一个点在两套网格下的两组坐标，以及过渡矩阵怎样翻译' },
            intuition: '向量本身没动，是“尺子”换了。新基更斜、更长，坐标数字就跟着变。',
            analogy: { title: '生活比喻', text: '像用厘米和英寸量同一张桌子：长度不变，数字变了。' },
            geometry: { title: '几何画面', text: '两套网格叠在一起，同一个点有两组坐标；过渡矩阵负责翻译。' },
            formula: {
              title: '数学语言',
              lines: ['(α₁′, …, αₙ′) = (α₁, …, αₙ)P', 'x_old = P x_new', 'x_new = P⁻¹ x_old'],
              note: 'P 的列是新基在旧基下的坐标；方向别弄反。'
            },
            steps: [
              { title: '写过渡矩阵', text: '把新基向量在旧基下的坐标按列排成 P。' },
              { title: '翻译坐标', text: '旧坐标 = P × 新坐标。' },
              { title: '反解', text: '新坐标 = P⁻¹ × 旧坐标。' }
            ],
            pitfall: 'P 的列是新基在旧基下的坐标；方向别弄反。',
            remember: '换基 = 换尺子；坐标通过过渡矩阵翻译。',
            related: ['coordinates', 'similar', 'basis']
          },
          {
            id: 'linearTransform',
            section: 's4',
            title: '线性变换：保持加法和数乘的机器',
            kicker: '不把直线掰弯',
            oneLine: '线性变换 T 满足 T(u+v) = T(u) + T(v) 和 T(ku) = kT(u)；它把直线映成直线（或点），原点不动。',
            keywords: ['线性变换', '加法', '数乘', '原点'],
            anim: { key: 'linearTransform', hint: '左边是线性变换，网格线仍平行等距；右边是非线性变换，直线被掰弯' },
            intuition: '线性变换不会“弯”空间：网格线仍然平行、等距。它可能拉伸、旋转、投影，但不会把直线掰弯。',
            analogy: { title: '生活比喻', text: '像把一张画在橡胶膜上的网格均匀拉伸：可以斜、可以扁，但不会把直线变成曲线。' },
            geometry: { title: '几何画面', text: '线性变换由基向量的去向完全决定；非线性变换则会把网格弯成曲线。' },
            formula: {
              title: '数学语言',
              lines: ['T(u + v) = T(u) + T(v)', 'T(ku) = kT(u)', 'T(0) = 0'],
              note: '平移不是线性变换（原点会动）；它是仿射变换。'
            },
            steps: [
              { title: '验加法', text: '先加再变，和先变再加，结果一样。' },
              { title: '验数乘', text: '先乘倍数再变，和先变再乘倍数，结果一样。' },
              { title: '看原点', text: '线性变换一定把原点送到原点。' }
            ],
            pitfall: '平移不是线性变换（原点会动）；它是仿射变换。',
            remember: '线性变换 = 保持加法与数乘的机器。',
            related: ['matrixRepresentation', 'matrixTransform']
          },
          {
            id: 'matrixRepresentation',
            section: 's5',
            title: '线性变换的矩阵：把基的去向排成列',
            kicker: '看它把基送到哪',
            oneLine: '选定基后，线性变换 T 的矩阵的第 j 列，就是 T(αⱼ) 在这组基下的坐标。',
            keywords: ['矩阵表示', '基', '列向量', '线性变换'],
            anim: { key: 'matrixRepresentation', hint: '看 T 把两个基向量送到新位置，这些“去向”怎样拼成矩阵的两列' },
            intuition: '想知道一台线性机器怎么工作，只需要看它把每个基向量送到哪里；这些“去向”排起来就是矩阵。',
            analogy: { title: '生活比喻', text: '像记录一支队伍的去向：每个人（基向量）走到哪，按顺序写成一张表（矩阵）。' },
            geometry: { title: '几何画面', text: '矩阵的列 = 基向量的像；整个变换由这些列线性组合出来。' },
            formula: {
              title: '数学语言',
              lines: ['T(αⱼ) = a₁ⱼα₁ + … + aₘⱼαₘ', 'A = [T(α₁)  …  T(αₙ)]', 'T(x) = Ax（在选定基下）'],
              note: '同一个变换，换一组基，矩阵就变了；矩阵依赖基。'
            },
            steps: [
              { title: '选基', text: '给定义域和值域各选一组基。' },
              { title: '送基向量', text: '逐个计算 T(αⱼ)。' },
              { title: '写坐标', text: '把像的坐标按列排成矩阵。' }
            ],
            pitfall: '同一个变换，换一组基，矩阵就变了；矩阵依赖基。',
            remember: '矩阵的列 = 基向量的像。',
            related: ['linearTransform', 'basisChange', 'matrixTransform']
          }
        ]
      }
    ]
  };
});
