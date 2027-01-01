// Static course material only. Equations use native MathML, with no remote typesetter.
(() => {
  const launch = document.getElementById('openStudy');
  const dialog = document.createElement('dialog');
  dialog.id = 'study';
  dialog.setAttribute('aria-labelledby', 'studyTitle');
  document.body.append(dialog);

  const chapters = ['退化模型与总览', '传统信号处理', '物理反演与频域', '深度学习复原',
    '自监督与前沿探索', '评价指标', '算法速查表', '答辩讲解'];
  // One index for the route map, revision table.
  const topics = [
    ['fir', '窗函数 FIR', '像筛子一样过滤', '频率选择'],
    ['haar', '改进 Haar 小波', '分析相邻像素变化', '多尺度局部特征'],
    ['blocks', 'NLM', '找相似区域投票', '非局部自相似'],
    ['blocks', 'BM3D', '相似区域联合去噪', '自相似与稀疏性'],
    ['wiener', '维纳反卷积', '有节制地逆转模糊', '物理退化模型'],
    ['optics', 'OpticsLab', '多份证据相互验证', '观测一致性'],
    ['notch', '频域陷波', '定点削弱干扰', '周期频率特征'],
    ['drunet', 'DRUNet', '识别噪声再减去', '残差学习'],
    ['restormer', 'Restormer', '综合全图特征', '通道注意力'],
    ['face', 'CodeFormer / GFPGAN', '根据经验补画人脸', '生成式先验'],
    ['video', 'FastDVDnet', '参考前后画面', '时间相关性'],
    ['blind', 'TM-BSN / IDF', '没有干净答案也能学习', '自监督与蒸馏'],
    ['semantic', '语义分区', '不同区域区别处理', '语义信息'],
    ['mamba', 'Mamba', '一边处理一边记忆', '状态空间模型'],
    ['isf', 'ISF', '从两个角度约束结果', '空间与频域协同']
  ];
  const jump = (id, label) => `<button data-jump="${id}">${label}</button>`;
  const method = (key, label) => `<button class="try" data-method="${key}">用当前图片试试${label} →</button>`;
  const example = (query, label) => `<a target="_blank" rel="noopener" href="?${query}">${label} ↗</a>`;
  const sizes = {patches:164, blur:100, notch:115, unet:88, attention:138, video:140, blind:142, state:125};
  const picture = (name, caption) => `<figure><img width="${name === 'unet' ? 300 : 340}" height="${sizes[name]}" loading="lazy" src="./study/${name}.svg" alt=""><figcaption>${caption}</figcaption></figure>`;
  const range = (id, label, min, max, value) => `<label for="s-${id}">${label}
    <input id="s-${id}" type="range" min="${min}" max="${max}" value="${value}"><output for="s-${id}"></output></label>`;
  const plot = (id, title) => `<svg id="s-${id}" role="img" aria-label="${title}" viewBox="0 0 360 150"></svg>`;

  function build() {
    dialog.innerHTML = `
    <div class="study-head">
      <h2 id="studyTitle">算法原理与通俗讲解</h2>
      <button id="s-close" autofocus>返回实验台 <span aria-hidden="true">×</span></button>
    </div>
    <nav aria-label="讲解目录">
      ${chapters.map((name,i)=>jump(i, name)).join('')}
      <select aria-label="选择讲解章节">${chapters.map((name,i)=>`<option value="${i}">${i+1} / 8　${name}</option>`).join('')}</select>
    </nav>
    <div class="pages">
    <section>
      <h3>模糊和噪声带走了什么？</h3>
      <p>怎样从一张模糊、有噪声的照片中，尽可能恢复真实的原图？可以像医生看病一样，先判断问题，再选择方法，最后检查效果。</p>
      <div class="scene">
        <div><img src="./study/original.svg" alt="山脊与积雪轮廓清晰">原始图像 x</div>
        <span>模糊加噪</span>
        <div><img src="./study/degraded.svg" alt="轮廓扩散，出现随机颗粒">退化图像 y</div>
        <span>算法复原</span>
        <div><img src="./study/estimate.svg" alt="轮廓重新显现，仍有细小差异">复原估计 x̂</div>
      </div>
      <div class="eq"><math display="block"><mrow><mi>y</mi><mo>=</mo><mi>H</mi><mi>x</mi><mo>+</mo><mi>n</mi><mspace width="2em"/><mover accent="true"><mi>x</mi><mo>^</mo></mover><mo>=</mo><mi>g</mi><mo stretchy="false">(</mo><mi>y</mi><mo stretchy="false">)</mo></mrow></math></div>
      <p>示意图用 <b>x</b> 表示原图。相机抖动等作用 <b>H</b> 让轮廓变模糊，随机噪声 <b>n</b> 叠加后，得到实际拍到的 <b>y</b>。算法 <b>g</b> 据此给出估计 <b>x̂</b>。看积雪边界，几种不同的轮廓模糊后可能看起来一样。信息已经丢失，逆向恢复未必有唯一解。</p>
      <h4>算法总览图</h4>
      <p class="note">按可利用的线索选择路线，点算法名看原理。各路线可以组合。</p>
      <div class="routes">
        ${[['频率、邻域与重复纹理',0,4],['已知模糊、多帧或条纹',4,7],['训练数据与图像先验',7,11],['自监督、区域与长程关联',11,15]].map(([name,start,end])=>`
        <div><b>${name}</b><div>${topics.slice(start,end).map(([id,title])=>jump(id,title)).join('')}</div></div>`).join('')}
      </div>
      <div class="links">${jump(5,'评价复原效果 · PSNR / SSIM / LPIPS')}${jump(6,'查看速查表')}</div>
    </section>
    <section hidden>
      <h3 id="fir">窗函数 FIR 如何筛选频率？</h3>
      <p>低频描述大致轮廓和缓慢变化的亮度。高频里既有随机颗粒，也有头发和边缘。低通滤波器像筛子，能压低一部分噪声，也可能把发丝一起滤掉。</p>
      <div class="eq"><math display="block"><mrow><msub><mi>h</mi><mi>d</mi></msub><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><mi>sin</mi><mo>⁡</mo><mo stretchy="false">(</mo><msub><mi>ω</mi><mi>c</mi></msub><mo stretchy="false">(</mo><mi>n</mi><mo>−</mo><mi>α</mi><mo stretchy="false">)</mo><mo stretchy="false">)</mo></mrow><mrow><mi>π</mi><mo stretchy="false">(</mo><mi>n</mi><mo>−</mo><mi>α</mi><mo stretchy="false">)</mo></mrow></mfrac></mrow></math></div>
      <div class="eq"><math display="block"><mrow><msub><mi>h</mi><mi>d</mi></msub><mo stretchy="false">(</mo><mi>α</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><msub><mi>ω</mi><mi>c</mi></msub><mi>π</mi></mfrac><mspace width="2em"/><mi>h</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mo>=</mo><msub><mi>h</mi><mi>d</mi></msub><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo><mi>w</mi><mo stretchy="false">(</mo><mi>n</mi><mo stretchy="false">)</mo></mrow></math></div>
      <p>理想低通的冲激响应无限长。保留 N 个点，以 α = (N − 1) / 2 为中心，中心值取极限。乘以窗函数 w 后得到有限冲激响应，再归一化直流增益。平滑收尾能减弱旁瓣和振铃，代价通常是过渡带变宽。</p>
      <div id="s-fir" class="demo">
        <strong>动手看频率响应</strong>
        ${range('cut','截止频率',3,100,36)}
        <label>窗函数<select id="s-window"><option>Blackman</option><option>Hann</option><option>Hamming</option><option value="Rectangular">矩形窗</option></select></label>
        <label>长度 N<select id="s-taps"><option>11</option><option>21</option><option selected>31</option><option>51</option></select></label>
        ${plot('response','窗函数 FIR 的幅度响应与理想低通对照')}
        <small>实线为实际幅度，虚线为理想低通。横轴为相对奈奎斯特频率，纵轴为增益。</small>
        <p role="status"></p>
      </div>
      <p>试着缩短窗长，再切换矩形窗观察波纹。实验台用同一组系数先逐行、再逐列滤波。讲解里的滑块只改变示例，不会改写实验台参数。</p>
      ${method('fir','窗函数')}
      <h3 id="haar">改进 Haar 小波怎样保住边缘？</h3>
      <p>把相邻像素拆成两部分。近似系数 a 记录整体亮度，数值是均值的 √2 倍。细节系数 d 记录局部变化，正负表示变化方向。</p>
      <div class="eq"><math display="block"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><msub><mi>x</mi><mn>1</mn></msub></mrow><msqrt><mn>2</mn></msqrt></mfrac><mspace width="2em"/><mi>d</mi><mo>=</mo><mfrac><mrow><msub><mi>x</mi><mn>0</mn></msub><mo>−</mo><msub><mi>x</mi><mn>1</mn></msub></mrow><msqrt><mn>2</mn></msqrt></mfrac></mrow></math></div>
      <div class="eq"><math display="block"><mrow><mover accent="true"><mi>d</mi><mo>^</mo></mover><mo>=</mo><mi mathvariant="normal">sgn</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>d</mi><mo stretchy="false">)</mo><mi>max</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi mathvariant="normal">∣</mi><mi>d</mi><mi mathvariant="normal">∣</mi><mo>−</mo><mi>T</mi><mo separator="true">,</mo><mn>0</mn><mo stretchy="false">)</mo></mrow></math></div>
      <div id="s-haar" class="demo">
        <strong>动手做一次软阈值去噪</strong>
        <div class="links"><button data-pair="160,66,47">原例</button><button data-pair="220,30,30">明显边缘</button><button data-pair="126,132,12">平坦区域</button></div>
        ${range('a','像素 A',0,255,160)}${range('b','像素 B',0,255,66)}${range('threshold','阈值 T',0,181,47)}
        <div class="pairs"><div></div><div></div><div></div><div></div></div>
        <p role="status"></p>
      </div>
      <div class="eq"><math display="block"><mrow><msub><mover accent="true"><mi>x</mi><mo>^</mo></mover><mn>0</mn></msub><mo>=</mo><mfrac><mrow><mi>a</mi><mo>+</mo><mover accent="true"><mi>d</mi><mo>^</mo></mover></mrow><msqrt><mn>2</mn></msqrt></mfrac><mspace width="2em"/><msub><mover accent="true"><mi>x</mi><mo>^</mo></mover><mn>1</mn></msub><mo>=</mo><mfrac><mrow><mi>a</mi><mo>−</mo><mover accent="true"><mi>d</mi><mo>^</mo></mover></mrow><msqrt><mn>2</mn></msqrt></mfrac></mrow></math></div>
      <p>把 T 调到零，两个像素原样返回。增大 T，小差异先消失，大差异还会保留一部分。真实图像中，细小纹理也可能被误删。改进版从局部细节估计噪声，在不同位置调节力度，并用 SURE（斯坦无偏风险估计）为子带选择软阈值，让噪声大的区域多滤一点。</p>
      ${method('wave','Haar 小波')}
      <h3 id="blocks">NLM 与 BM3D 怎样借用相似纹理？</h3>
      <p>一面砖墙上，砖块的纹理重复出现，噪声却各不相同。非局部均值（NLM）让其他位置投票。比较像素周围的图块，越相似，中心像素的权重越大。</p>
      <div class="eq"><math display="block"><mrow><msub><mover accent="true"><mi>x</mi><mo>^</mo></mover><mi>i</mi></msub><mo>=</mo><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><msub><mi>y</mi><mi>j</mi></msub><mspace width="2em"/><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>=</mo><mn>1</mn></mrow></math></div>
      ${picture('patches','重复的砖纹相互印证，随机颗粒被削弱。')}
      <p>BM3D 将相似块堆成三维数组，联合变换后收缩系数，逆变换并加权拼回。先用硬阈值得到初估，再重新匹配，按初估系数 cᵦ 的能量进行维纳精修。</p>
      <div class="eq"><math display="block"><mrow><mi>G</mi><mo>=</mo><mfrac><mrow><mi mathvariant="normal">∣</mi><msub><mi>c</mi><mi>b</mi></msub><msup><mi mathvariant="normal">∣</mi><mn>2</mn></msup></mrow><mrow><mi mathvariant="normal">∣</mi><msub><mi>c</mi><mi>b</mi></msub><msup><mi mathvariant="normal">∣</mi><mn>2</mn></msup><mo>+</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></mfrac></mrow></math></div>
      <p>信号强时增益 G 接近 1，噪声方差 σ² 占优时 G 接近 0。相似块选错，也可能把不相关的纹理混在一起。</p>
      ${method('bm','BM3D')}
    </section>
    <section hidden>
      <h3 id="wiener">维纳反卷积为什么要给分母加 K？</h3>
      <p>手抖会让一个点的光沿运动方向散开。频域中，模糊响应 H 把某些频率压得很低。直接用观测频谱 Y 除以 H，连噪声也会被放大。H 为零时，这个频率已经无法直接找回。</p>
      ${picture('blur','原本狭窄的亮条随着相机运动而扩散，复原后仍可能留下残影。')}
      <div class="eq"><math display="block"><mrow><mover accent="true"><mi>X</mi><mo>^</mo></mover><mo>=</mo><mfrac><msup><mi>H</mi><mo>∗</mo></msup><mrow><mi mathvariant="normal">∣</mi><mi>H</mi><msup><mi mathvariant="normal">∣</mi><mn>2</mn></msup><mo>+</mo><mi>K</mi></mrow></mfrac><mi>Y</mi></mrow></math></div>
      <p>H* 表示复共轭。这里用常数 K 近似噪声与信号的功率谱之比。K 像一道保护装置，限制逆滤波的放大倍数。过大又会压低有效细节。</p>
      <div id="s-wiener" class="demo">
        <strong>比较同一频点的放大倍数</strong>
        ${range('k','正则化 K',-400,0,-130)}
        ${range('h','响应 |H|',5,100,10)}
        ${plot('gain','维纳增益和直接逆滤波增益随模糊响应的变化')}
        <small>实线为维纳增益，虚线为直接逆滤波。横轴为 |H|，纵轴为放大倍数。圆点标出所选频率的响应。</small>
        <p role="status"></p>
        <button id="s-best">使用讲义值 K = 0.05</button>
      </div>
      <p>讲义记录的一组实验中，直接逆滤波的 PSNR 为 10.07 dB，取 K = 0.05 后达到 31.89 dB。该值只对应原实验。这里计算单频增益，未对照片实测 PSNR。BM3D 的维纳精修作用于图块系数，两者处理的对象不同。</p>
      <h3 id="optics">OpticsLab 怎样用多份证据复原？</h3>
      <p>同一场景多拍几张，利用不同曝光提供的互补信息。像破案时交叉核对证词，把估计图像重新模拟拍摄，看它能否解释每一组观测。</p>
      <div class="eq"><math display="block"><mrow><munder><mrow><mi>min</mi><mo>⁡</mo></mrow><mi>x</mi></munder><mo fence="true" stretchy="true" minsize="1.2em" maxsize="1.2em">(</mo><mi mathvariant="normal">∥</mi><mi>A</mi><mi>x</mi><mo>−</mo><mi>y</mi><msubsup><mi mathvariant="normal">∥</mi><mn>2</mn><mn>2</mn></msubsup><mo>+</mo><mi>ρ</mi><mi mathvariant="normal">∥</mi><mi>B</mi><mi>x</mi><mo>−</mo><mi>b</mi><msubsup><mi mathvariant="normal">∥</mi><mn>2</mn><mn>2</mn></msubsup><mo>+</mo><mi>λ</mi><mi>R</mi><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo fence="true" stretchy="true" minsize="1.2em" maxsize="1.2em">)</mo></mrow></math></div>
      <p>第一项核对前四帧，第二项核对第五帧，ρ 决定第五帧的权重。第三项约束不合理的变化，λ 控制约束强度。这个目标式概括了观测一致性。</p>
      <div class="links">${example('case=four','四帧基线')}${example('case=fixed','仅加第五帧')}${example('case=five','五帧完整方案')}</div>
      <p class="note">↗ 在新标签页打开预设，保留当前实验。固定古建筑和噪声种子，依次比较新增曝光、标定和残差修正的影响。仓库记录的 PSNR 依次为 32.916、32.599、33.195 dB，完整方案的提升不能全归因于第五帧。</p>
      <a download href="./experiments/phase-field-hd.csv">下载多帧对照数据 CSV</a>
      <h3 id="notch">频域陷波怎样定点消除条纹？</h3>
      <p>规则条纹在频谱中常形成成对亮峰。掩膜 M 只衰减特定频率，再用逆变换回到图像。与大范围低通相比，陷波更有针对性，但与条纹同频的织物或砖墙也可能被误删。</p>
      <div class="eq"><math display="block"><mrow><mover accent="true"><mi>x</mi><mo>^</mo></mover><mo>=</mo><msup><mi mathvariant="script">F</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy="false">(</mo><mi>M</mi><mo>⋅</mo><mi>Y</mi><mo stretchy="false">)</mo></mrow></math></div>
      ${picture('notch','中图橙圈标出一对干扰峰，右图显示抑制条纹后的效果。')}
      <div class="links">${example('case=sine','单频条纹')}${example('case=ellipse','椭圆波')}${example('case=fabric','无干扰织物')}</div>
      <p>在“抑制分量”里检查屋檐是否被误删。换成方向随位置变化的椭圆波，观察能量分散后的残留。织物没有加干扰，若抑制分量中出现布纹，说明真实细节也被削弱了。</p>
      <a download href="./experiments/notch-hd.csv">下载 72 组高清陷波数据 CSV</a>
    </section>
    <section hidden>
      <h3 id="drunet">DRUNet 怎样估计该减掉的噪声？</h3>
      <p>传统滤波由人指定规则，深度学习从大量样本中学习图像规律。讲义把 DRUNet 的处理写成残差形式。给 U-Net 输入含噪图像 u 和噪声强度图 ks，将输入与网络复原结果之差记作预测残差 R。</p>
      <div class="eq"><math display="block"><mrow><mover accent="true"><mi>x</mi><mo>^</mo></mover><mo>=</mo><mi>u</mi><mo>−</mo><mi>α</mi><msub><mi>R</mi><mi>θ</mi></msub><mo stretchy="false">(</mo><mi>u</mi><mo separator="true">,</mo><mi>k</mi><mi>s</mi><mo stretchy="false">)</mo></mrow></math></div>
      ${picture('unet','U-Net 先缩小尺度获取上下文，再逐级恢复分辨率，通过跳跃连接保留局部信息。')}
      <p>k 调节告诉网络的噪声强度，α 控制实际减去多少残差。像医生按病情确定剂量，噪声估计偏高就可能过度平滑。讲义记录的一组对照中，仅把 k 从 1 调至 1.35，PSNR 就提高了 3.108 dB。这个增益来自讲义，未在本站复测。</p>
      <h3 id="restormer">Restormer 如何利用全图信息？</h3>
      <p>修复建筑上一扇模糊的窗户时，其他位置的清晰窗框也能提供线索。注意力机制让不同特征相互参考。</p>
      <div class="eq"><math display="block"><mrow><mi>A</mi><mo>=</mo><mi mathvariant="normal">Softmax</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>Q</mi><msup><mi>K</mi><mi mathvariant="sans-serif">T</mi></msup><mi mathvariant="normal">/</mi><mi>τ</mi><mo stretchy="false">)</mo></mrow></math></div>
      <p>按每行一个通道来写，Q 是查询特征，K 是匹配特征，τ 调节分数尺度。Softmax 把相关程度转成权重。Restormer 的 MDTA 在整个空间上汇集信息，实际计算的是通道之间的注意力，避免逐对比较全图像素。</p>
      ${picture('attention','局部邻域与全图关联的概念示意。连线表示可参考的信息。')}
      ${method('net','Restormer')}
      <h3 id="face">CodeFormer 与 GFPGAN 如何补画人脸？</h3>
      <p>熟悉人脸结构的画师能推测模糊的眼睛、嘴唇和皮肤应该是什么样。生成式网络也会借助学到的人脸先验补充细节。讲义用下面的融合式控制修改范围。</p>
      <div class="eq"><math display="block"><mrow><mover accent="true"><mi>x</mi><mo>^</mo></mover><mo>=</mo><mi>z</mi><mo>+</mo><mi>γ</mi><mi>M</mi><mo>⊙</mo><mo stretchy="false">(</mo><mi>G</mi><mo>−</mo><mi>z</mi><mo stretchy="false">)</mo></mrow></math></div>
      <p>z 是普通复原结果，G 是生成的人脸，掩膜 M 指定修改位置，⊙ 表示逐元素相乘，γ 决定修改程度。生成的细节可能从未出现在原图中。看起来更清晰，不代表更加真实。</p>
      <h3 id="video">FastDVDnet 如何借用前后帧？</h3>
      <div class="eq"><math display="block"><mrow><msub><mover accent="true"><mi>x</mi><mo>^</mo></mover><mi>t</mi></msub><mo>=</mo><msub><mi>f</mi><mi>θ</mi></msub><mo stretchy="false">(</mo><msub><mi>y</mi><mrow><mi>t</mi><mo>−</mo><mn>2</mn><mo>:</mo><mi>t</mi><mo>+</mo><mn>2</mn></mrow></msub><mo stretchy="false">)</mo></mrow></math></div>
      ${picture('video','取目标帧和前后各两帧，利用五帧信息恢复中间一帧。')}
      <p>相邻画面里的景物通常相近，随机噪声却有差异。直接平均容易让移动的物体出现重影，网络要同时利用时间上的重复信息和运动线索。</p>
    </section>
    <section hidden>
      <h3 id="blind">TM-BSN / IDF 没有干净答案也能学吗？</h3>
      <p>真实拍摄中很难得到完全对应的无噪照片。盲点网络遮住目标像素，根据周围信息预测它。如果中心噪声在给定信号后与可见噪声独立且均值为零，网络可以学习可预测的信号，却很难猜中随机噪声。</p>
      ${picture('blind','遮住中心像素，利用邻域估计亮度。图中的 120 仅为示例。')}
      <p>相机处理可能使邻近噪声相关。TM-BSN 用三角掩膜构造盲区，减少相关噪声泄漏。讲义的教师与学生示例中，TM-BSN 提供多路预测，IDF 学习复原。本站改进版另用配对参考图训练校正器，将原版学生、混合噪声、手机噪声和三方向校正四路等权融合。</p>
      <div class="links">${example('demo=fusion','打开改进版 TM-BSN 样例')}</div>
      <p class="note">样例会在新标签页载入模型。首次运行需要联网获取权重，也可以在算法参数中手动导入。</p>
      <h3 id="semantic">语义分区怎样决定相信哪种结果？</h3>
      <div class="eq"><math display="block"><mrow><mover accent="true"><mi>x</mi><mo>^</mo></mover><mo stretchy="false">(</mo><mi>p</mi><mo stretchy="false">)</mo><mo>=</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>w</mi><mi>i</mi></msub><mo stretchy="false">(</mo><mi>p</mi><mo stretchy="false">)</mo><msub><mi>z</mi><mi>i</mi></msub><mo stretchy="false">(</mo><mi>p</mi><mo stretchy="false">)</mo></mrow></math></div>
      <p>多个算法各给出结果 zᵢ。根据位置 p 的图像内容分配非负权重 wᵢ，并让权重之和为 1。拖动下方滑块，观察两路候选在一个像素上的融合。</p>
      <div class="demo" id="s-mix">
        <strong>保边候选 180，平滑候选 120</strong>
        ${range('weight','保边权重',0,100,70)}
        <p role="status"></p>
      </div>
      <dl>
        <dt>人脸</dt><dd>保护五官和面部结构。</dd>
        <dt>建筑</dt><dd>保留直线和几何边缘。</dd>
        <dt>花瓣等纹理</dt><dd>减少平滑，保留自然变化。</dd>
        <dt>天空等平坦区域</dt><dd>适当加强去噪。</dd>
      </dl>
      <p>分区不准会改变权重，还可能在边界引入接缝。讲义中的对照表明，分区未必超过统一权重，应固定输入再比较。</p>
      <h3 id="mamba">Mamba 如何一边处理一边记忆？</h3>
      <p>阅读时需要记住上文，才能理解当前句子。把图像特征排成序列，内部状态 h 就能沿扫描路径传递较远位置的信息。用简化的状态空间递推表示为</p>
      <div class="eq"><math display="block"><mrow><msub><mi>h</mi><mi>t</mi></msub><mo>=</mo><mover accent="true"><mi>A</mi><mo>ˉ</mo></mover><msub><mi>h</mi><mrow><mi>t</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>+</mo><mover accent="true"><mi>B</mi><mo>ˉ</mo></mover><msub><mi>v</mi><mi>t</mi></msub></mrow></math></div>
      <div class="eq"><math display="block"><mrow><msub><mi>o</mi><mi>t</mi></msub><mo>=</mo><mi>C</mi><msub><mi>h</mi><mi>t</mi></msub><mo>+</mo><mi>D</mi><msub><mi>v</mi><mi>t</mi></msub></mrow></math></div>
      ${picture('state','输入 v 更新状态 h，再由状态和当前输入共同产生输出 o。')}
      <p>Mamba 可以根据输入选择保留或更新哪些信息。固定状态维度时，扫描的计算量随序列长度线性增长。</p>
      <h3 id="isf">ISF 为什么同时检查空间和频率？</h3>
      <div class="eq"><math display="block"><mrow><mi mathvariant="script">L</mi><mo>=</mo><msub><mi mathvariant="script">L</mi><mrow><mi mathvariant="normal">s</mi><mi mathvariant="normal">p</mi><mi mathvariant="normal">a</mi><mi mathvariant="normal">c</mi><mi mathvariant="normal">e</mi></mrow></msub><mo>+</mo><mi>λ</mi><msub><mi mathvariant="script">L</mi><mrow><mi mathvariant="normal">f</mi><mi mathvariant="normal">r</mi><mi mathvariant="normal">e</mi><mi mathvariant="normal">q</mi></mrow></msub></mrow></math></div>
      <p>空间项检查轮廓、纹理和亮度变化。频域项关注特定干扰是否受到抑制，真实纹理是否仍被保留。λ 调节两方面的相对影响。</p>
      <p class="note">按讲义的项目进度，Mamba 与 ISF 都是待训练或验证的探索路线，尚无独立实验结论。</p>
    </section>
    <section hidden>
      <h3>三位评委为什么会给出不同答案？</h3>
      <p>一张过度平滑的照片可能少了很多噪点，也丢了细小纹理。把同一张复原图与对齐的干净参考图比较，像素、结构和感知特征会给出不同判断。</p>
      <h4>PSNR 看像素误差，越高越好</h4>
      <div class="eq"><math display="block"><mrow><mrow><mi mathvariant="normal">P</mi><mi mathvariant="normal">S</mi><mi mathvariant="normal">N</mi><mi mathvariant="normal">R</mi></mrow><mo>=</mo><mn>10</mn><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mfrac><msup><mi>L</mi><mn>2</mn></msup><mrow><mi mathvariant="normal">M</mi><mi mathvariant="normal">S</mi><mi mathvariant="normal">E</mi></mrow></mfrac></mrow></math></div>
      <p>MSE 为逐像素误差平方的平均值，8 位图像的峰值 L 为 255。误差为零，PSNR 为正无穷。</p>
      <div class="demo" id="s-psnr"><strong>误差减半会提高多少分？</strong>
        ${range('rmse','均方根误差',0,50,10)}
        <p role="status"></p>
      </div>
      <h4>SSIM 看结构，越高越好</h4>
      <p>在局部区域比较亮度、对比度与结构。即使像素误差相近，窗框边缘和纹理保留程度也可能不同。</p>
      <h4>LPIPS 看感知特征距离，越低越好</h4>
      <p>利用神经网络比较图像特征。视觉特征相近仍不能证明生成的细节真实存在。</p>
      <h4>怎样读实验台的实际评分？</h4>
      <p>实验台以左图亮度为参考，显示 PSNR、SSIM、MAE 和 GMAE。MAE 是平均绝对误差，GMAE 看水平和垂直相邻亮度差的误差，后两项越低越好。LPIPS 仅作原理介绍。上传照片若没有干净参考图，评分只能反映相对输入的变化。</p>
      <p>固定图源、尺寸、噪声类型和种子，每次只改一个参数。对照三图、评分与抑制分量，检查被移除的是颗粒还是细节。</p>
    </section>
    <section hidden>
      <h3>用一句话记住每种算法</h3>
      <p>点名称回到讲解。带“用当前图片试试”的按钮会切换实验台方法，带 ↗ 的预设会另开标签页。其余内容用于理解原理。</p>
      <table><thead><tr><th>算法</th><th>通俗理解</th><th>核心规律</th></tr></thead>
      <tbody>${topics.map(([id,name,idea,rule])=>`<tr><th scope="row">${jump(id,name)}</th><td>${idea}</td><td>${rule}</td></tr>`).join('')}</tbody></table>
    </section>
    <section hidden>
      <h3>如何讲清整张算法总览图？</h3>
      <p>本项目从图像退化模型出发，研究如何区分真实图像信息与噪声。复原的难点在于，噪声和真实细节有时具有相同的频率特征。</p>
      <p>从信号与系统课程中的窗函数 FIR 滤波出发，我们用频率选择实现基础去噪。但高频中也有边缘和发丝，所以又引入 Haar 小波分析局部变化，用 BM3D 寻找相似图块，让重复纹理相互印证。</p>
      <p>当退化原因比较明确时，可以针对成因设计复原方法。维纳反卷积限制逆滤波的噪声放大，多帧物理反演核对不同观测，频域陷波则针对周期干扰。对照实验还要检查算法在什么情况下会误删真实纹理。</p>
      <p>对于更复杂的退化场景，DRUNet、Restormer 等方法从数据中学习图像先验。生成式方法能补充视觉细节，真实性仍需核对。Mamba 和 ISF 是后续需要验证的方向。</p>
      <p>评价时，PSNR 关注像素误差，SSIM 关注结构，LPIPS 关注感知特征。算法复杂度本身不能决定效果，退化模型、噪声分布、参数匹配和复原目标共同影响结果。</p>
      <blockquote>从频率选择走向信息选择。除了知道要滤掉哪些频率，还要判断哪些信息来自噪声，哪些属于真实图像。</blockquote>
      <div class="links">${jump(0,'回到算法总览图')}${jump(6,'复习算法速查表')}</div>
    </section>
    <div class="pager"><button id="s-prev"></button><button id="s-next"></button></div>
    </div>`;
  }


  const find = selector => dialog.querySelector(selector);
  const control = name => find('#s-' + name);
  function read(name, format = String) {
    const input = control(name);
    const value = Number(input.value);
    const display = format(value);
    input.nextElementSibling.value = display;
    input.setAttribute('aria-valuetext', display);
    input.style.setProperty('--pct', (value - input.min) / (input.max - input.min) * 100 + '%');
    return value;
  }

  function haar() {
    const x = read('a'), y = read('b'), t = read('threshold');
    const a = (x + y) / Math.SQRT2, d = (x - y) / Math.SQRT2;
    const soft = Math.sign(d) * Math.max(Math.abs(d) - t, 0);
    const pixels = [x, y, (a + soft) / Math.SQRT2, (a - soft) / Math.SQRT2];
    [...find('.pairs').children].forEach((el, i) => {
      const v = pixels[i];
      el.style.background = `rgb(${v},${v},${v})`;
      el.style.color = v > 117 ? 'black' : 'white';
      el.textContent = ['输入 A','输入 B','复原 A','复原 B'][i] + ' ' + v.toFixed(i < 2 ? 0 : 1);
    });
    const note = d === 0 ? '输入相同，没有细节差异。' : !t ? '阈值为零，差异完整保留。' :
      soft === 0 ? '差异被消除，两个像素都回到均值。' : '仍保留一部分差异，边缘变柔和。';
    find('#s-haar p').textContent = `近似 a = ${a.toFixed(2)}，细节 d = ${d.toFixed(2)}，收缩后 d̂ = ${soft.toFixed(2)}。${note}`;
  }

  // Both plots use linear axes. Sample the FIR at 241 frequencies including DC and Nyquist.
  function chart(id, start, top, ticks, reference, response, marker) {
    const x = v => 30 + 316 * (v - start) / (1 - start);
    const y = v => 124 - 112 * v / top;
    const point = (a,b) => x(a).toFixed(2) + ',' + y(b).toFixed(2);
    const path = fn => Array.from({length:241}, (_, i) => {
      const f = start + (1 - start) * i / 240;
      return point(f,fn(f));
    }).join(' ');
    control(id).innerHTML = `
      ${ticks.map(v=>`<path d="M30 ${y(v)}h316" stroke="var(--b)"/><text x="15" y="${y(v)+4}">${v}</text>`).join('')}
      ${[start,0.25,0.5,0.75,1].map(v=>`<text x="${x(v)}" y="143">${v}</text>`).join('')}
      <g fill="none" stroke-width="2" stroke-linejoin="round">
        <polyline stroke="var(--compare)" stroke-dasharray="5 4" points="${typeof reference === 'function' ? path(reference) :
          [point(0,1),point(reference,1),point(reference,0),point(1,0)].join(' ')}"/>
        <polyline stroke="var(--a)" points="${path(response)}"/>
      </g>
      <circle cx="${x(marker)}" cy="${y(response(marker))}" r="4" fill="var(--a)"/>`;
  }

  function fir() {
    const c = read('cut', v=>v+'%') / 100;
    const m = (control('taps').value - 1) / 2;
    const win = control('window').value;
    const pi = Math.PI;
    // Even kernel around its centre. Combine both halves into a cosine sum.
    const taps = Array.from({length:m+1}, (_,i) => {
      const u = pi * i / m, b = Math.cos(u);
      const w = {Blackman:.42+.5*b+.08*Math.cos(2*u), Hann:.5+.5*b, Hamming:.54+.46*b, Rectangular:1}[win];
      return i ? 2*w*Math.sin(pi*i*c)/(pi*i) : c;
    });
    const dc = taps.reduce((a,b)=>a+b);
    const gain = f => Math.abs(taps.reduce((s,t,i)=>s+t*Math.cos(pi*i*f),0)/dc);
    chart('response',0,1.25,[0,.5,1],c,gain,c);
    find('#s-fir p').textContent = `截止处增益 ${gain(c).toFixed(3)}。在 0.8 倍奈奎斯特频率处，保留约 ${(100*gain(.8)).toFixed(1)}% 的振幅。`;
  }

  function wiener() {
    const k = read('k', v=>(10**(v/100)).toFixed(4));
    const K = 10**(k/100);
    const h = read('h',v=>(v/100).toFixed(2))/100;
    const gain = x => x/(x*x+K);
    chart('gain',.05,20,[0,5,10,15,20],x=>1/x,gain,h);
    find('#s-wiener p').textContent = `直接逆滤波放大 ${(1/h).toFixed(2)} 倍，维纳增益为 ${gain(h).toFixed(2)} 倍。${K>h*h?'K 大于此处的响应平方，噪声放大受限，细节也会减弱。':'此处的响应平方至少与 K 一样大，减小 K 会进一步接近直接逆滤波。'}`;
  }

  function mix() {
    const w = read('weight',v=>v+'%');
    find('#s-mix p').textContent = `平滑权重 ${100-w}%，融合亮度 ${(120+.6*w).toFixed(1)}。`;
  }

  function psnr() {
    const e = read('rmse');
    find('#s-psnr p').textContent = e ? `MSE = ${e*e}，PSNR = ${(20*Math.log10(255/e)).toFixed(2)} dB。均方根误差减半，PSNR 提高约 6.02 dB。` : 'MSE = 0，PSNR = ∞。像素完全相同。';
  }

  function init() {
    build();
    const pages = find('.pages');
    const sections = [...pages.querySelectorAll('section')];
    const select = find('nav select');
    const prev = control('prev'), next = control('next');
    function go(key) {
      const target = sections[key] || find('#'+key);
      const section = target.closest('section');
      const index = sections.indexOf(section);
      sections.forEach(el => el.hidden = el !== section);
      dialog.querySelectorAll('nav button').forEach((el,i)=>el.setAttribute('aria-current',i===index?'page':'false'));
      select.value = String(index);
      prev.hidden = index === 0;
      next.hidden = index === chapters.length-1;
      prev.textContent = '← ' + (chapters[index-1] || '');
      next.textContent = (chapters[index+1] || '') + ' →';
      const heading = target === section ? section.querySelector('h3') : target;
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
      pages.scrollTop = heading === section.firstElementChild ? 0 : heading.offsetTop - 15;
    }
    select.onchange = () => go(select.value);
    prev.onclick = () => go(select.selectedIndex-1);
    next.onclick = () => go(select.selectedIndex+1);
    control('close').onclick = () => dialog.close();
    dialog.querySelectorAll('[data-jump]').forEach(el => el.onclick = () => go(el.dataset.jump));
    dialog.querySelectorAll('[data-method]').forEach(el => el.onclick = () => {
      const button = document.querySelector(`#methods [data-m="${el.dataset.method}"]`);
      dialog.close();
      button.click();
      button.focus({preventScroll:true});
      button.scrollIntoView({block:'center'});
    });
    dialog.querySelectorAll('[data-pair]').forEach(el => el.onclick = () => {
      [control('a').value,control('b').value,control('threshold').value] = el.dataset.pair.split(',');
      haar();
    });
    control('k').step = 'any';
    control('best').onclick = () => {
      control('k').value = 100*Math.log10(.05);
      wiener();
    };
    for (const [id,update] of Object.entries({haar,fir,wiener,mix,psnr})) {
      control(id).oninput = update;
      update();
    }
    go(0);
  }
  launch.onclick = () => {
    if (!dialog.children.length) init();
    dialog.showModal();
  };
  const query = new URLSearchParams(location.search);
  if (query.get('demo') === 'study' && !query.has('case')) launch.click();
})();
