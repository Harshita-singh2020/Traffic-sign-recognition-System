/* ==========================================================================
   Traffic Sign Recognition System Using CNN — Interactive Showcase Logic
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Authentic Vector Traffic Sign Definitions (GTSRB representative set)
     ------------------------------------------------------------------------ */
  const SIGNS = [
    {
      id: 'stop',
      classId: 14,
      name: 'STOP',
      category: 'prohibitory',
      desc: 'Octagonal red regulatory sign',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#DC2626" stroke="#FFFFFF" stroke-width="5"/>
        <polygon points="32,8 68,8 92,32 92,68 68,92 32,92 8,68 8,32" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="50" y="60" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-weight="800" font-size="25" letter-spacing="0.5">STOP</text>
      </svg>`,
      sim: {
        clear: [['STOP (Class 14)', 97.4], ['No Entry (Class 17)', 1.2], ['Yield (Class 13)', 0.7], ['Speed Limit 30 (Class 1)', 0.4]],
        dim: [['STOP (Class 14)', 78.6], ['No Entry (Class 17)', 12.4], ['Speed Limit 50 (Class 2)', 5.1], ['Yield (Class 13)', 2.4]],
        blur: [['STOP (Class 14)', 83.2], ['No Entry (Class 17)', 9.5], ['End of Priority (Class 12)', 4.0], ['Speed Limit 30 (Class 1)', 2.0]]
      }
    },
    {
      id: 'speed50',
      classId: 2,
      name: 'Speed Limit 50',
      category: 'prohibitory',
      desc: 'Circular red-ring speed sign',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" fill="#FFFFFF" stroke="#DC2626" stroke-width="10"/>
        <text x="50" y="63" text-anchor="middle" fill="#0F172A" font-family="Arial, sans-serif" font-weight="800" font-size="38">50</text>
      </svg>`,
      sim: {
        clear: [['Speed Limit 50 (Class 2)', 95.8], ['Speed Limit 30 (Class 1)', 2.1], ['Speed Limit 60 (Class 3)', 1.3], ['Speed Limit 80 (Class 5)', 0.5]],
        dim: [['Speed Limit 50 (Class 2)', 69.2], ['Speed Limit 30 (Class 1)', 15.8], ['Speed Limit 60 (Class 3)', 9.6], ['Speed Limit 80 (Class 5)', 3.7]],
        blur: [['Speed Limit 50 (Class 2)', 64.5], ['Speed Limit 60 (Class 3)', 19.3], ['Speed Limit 30 (Class 1)', 11.1], ['Speed Limit 80 (Class 5)', 3.4]]
      }
    },
    {
      id: 'speed30',
      classId: 1,
      name: 'Speed Limit 30',
      category: 'prohibitory',
      desc: 'Circular red-ring speed sign',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" fill="#FFFFFF" stroke="#DC2626" stroke-width="10"/>
        <text x="50" y="63" text-anchor="middle" fill="#0F172A" font-family="Arial, sans-serif" font-weight="800" font-size="38">30</text>
      </svg>`,
      sim: {
        clear: [['Speed Limit 30 (Class 1)', 94.9], ['Speed Limit 50 (Class 2)', 2.4], ['Speed Limit 80 (Class 5)', 1.4], ['Speed Limit 20 (Class 0)', 0.8]],
        dim: [['Speed Limit 30 (Class 1)', 66.8], ['Speed Limit 80 (Class 5)', 17.2], ['Speed Limit 50 (Class 2)', 10.4], ['Speed Limit 20 (Class 0)', 3.9]],
        blur: [['Speed Limit 30 (Class 1)', 61.9], ['Speed Limit 80 (Class 5)', 21.4], ['Speed Limit 50 (Class 2)', 11.6], ['Speed Limit 60 (Class 3)', 3.2]]
      }
    },
    {
      id: 'noentry',
      classId: 17,
      name: 'No Entry',
      category: 'prohibitory',
      desc: 'Solid red circle with white bar',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="46" fill="#DC2626" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="16" y="40" width="68" height="20" rx="2" fill="#FFFFFF"/>
      </svg>`,
      sim: {
        clear: [['No Entry (Class 17)', 98.1], ['STOP (Class 14)', 0.9], ['No Vehicles (Class 15)', 0.5], ['Priority Road (Class 12)', 0.2]],
        dim: [['No Entry (Class 17)', 81.3], ['STOP (Class 14)', 11.5], ['No Passing (Class 9)', 4.2], ['No Vehicles (Class 15)', 1.8]],
        blur: [['No Entry (Class 17)', 86.0], ['STOP (Class 14)', 7.4], ['No Vehicles (Class 15)', 3.6], ['Roundabout (Class 40)', 1.4]]
      }
    },
    {
      id: 'yield',
      classId: 13,
      name: 'Yield',
      category: 'warning',
      desc: 'Inverted red-bordered triangle',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,90 8,14 92,14" fill="#FFFFFF" stroke="#DC2626" stroke-width="10" stroke-linejoin="round"/>
      </svg>`,
      sim: {
        clear: [['Yield (Class 13)', 96.2], ['Road Work (Class 25)', 1.4], ['General Caution (Class 18)', 1.0], ['Priority Road (Class 12)', 0.7]],
        dim: [['Yield (Class 13)', 76.4], ['General Caution (Class 18)', 10.2], ['Slippery Road (Class 23)', 7.1], ['Road Work (Class 25)', 4.0]],
        blur: [['Yield (Class 13)', 79.1], ['Road Work (Class 25)', 9.6], ['General Caution (Class 18)', 6.3], ['No Vehicles (Class 15)', 3.0]]
      }
    },
    {
      id: 'caution',
      classId: 18,
      name: 'General Caution',
      category: 'warning',
      desc: 'Triangular warning sign',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,10 92,86 8,86" fill="#FFFFFF" stroke="#DC2626" stroke-width="9" stroke-linejoin="round"/>
        <rect x="45.5" y="34" width="9" height="29" rx="4" fill="#0F172A"/>
        <circle cx="50" cy="73" r="5" fill="#0F172A"/>
      </svg>`,
      sim: {
        clear: [['General Caution (Class 18)', 93.7], ['Traffic Signals (Class 26)', 2.5], ['Pedestrians (Class 27)', 1.8], ['Slippery Road (Class 23)', 1.1]],
        dim: [['General Caution (Class 18)', 71.5], ['Traffic Signals (Class 26)', 13.8], ['Pedestrians (Class 27)', 8.4], ['Road Work (Class 25)', 4.1]],
        blur: [['General Caution (Class 18)', 68.4], ['Traffic Signals (Class 26)', 15.2], ['Pedestrians (Class 27)', 10.1], ['Slippery Road (Class 23)', 4.2]]
      }
    },
    {
      id: 'turnright',
      classId: 33,
      name: 'Turn Right Ahead',
      category: 'mandatory',
      desc: 'Blue mandatory directional sign',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="46" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="3"/>
        <path d="M36 74 V44 H62 V32 L78 49 L62 66 V54 H46 V74 Z" fill="#FFFFFF"/>
      </svg>`,
      sim: {
        clear: [['Turn Right Ahead (Class 33)', 95.4], ['Ahead Only (Class 35)', 1.9], ['Go Straight/Right (Class 36)', 1.5], ['Turn Left Ahead (Class 34)', 0.6]],
        dim: [['Turn Right Ahead (Class 33)', 75.8], ['Go Straight/Right (Class 36)', 12.1], ['Ahead Only (Class 35)', 7.4], ['Keep Right (Class 38)', 2.9]],
        blur: [['Turn Right Ahead (Class 33)', 72.1], ['Go Straight/Right (Class 36)', 14.8], ['Keep Right (Class 38)', 7.6], ['Roundabout (Class 40)', 3.1]]
      }
    },
    {
      id: 'roundabout',
      classId: 40,
      name: 'Roundabout',
      category: 'mandatory',
      desc: 'Blue mandatory circular junction',
      svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="46" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="3"/>
        <path d="M50 22 A28 28 0 0 1 76 41" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
        <polygon points="81,47 68,42 78,32" fill="#FFFFFF"/>
        <path d="M74 63 A28 28 0 0 1 36 74" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
        <polygon points="30,72 41,65 39,79" fill="#FFFFFF"/>
        <path d="M24 59 A28 28 0 0 1 38 25" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
        <polygon points="45,21 34,30 35,17" fill="#FFFFFF"/>
      </svg>`,
      sim: {
        clear: [['Roundabout (Class 40)', 94.3], ['Keep Right (Class 38)', 2.3], ['Ahead Only (Class 35)', 1.7], ['Turn Right Ahead (Class 33)', 0.9]],
        dim: [['Roundabout (Class 40)', 70.6], ['Keep Right (Class 38)', 14.1], ['Keep Left (Class 39)', 8.2], ['Ahead Only (Class 35)', 4.5]],
        blur: [['Roundabout (Class 40)', 67.2], ['Keep Right (Class 38)', 15.9], ['Turn Right Ahead (Class 33)', 9.4], ['No Vehicles (Class 15)', 4.3]]
      }
    }
  ];

  /* ------------------------------------------------------------------------
     2. CNN Architecture Layer Data (Mapped to Sections 4.1–4.2 & 7)
     ------------------------------------------------------------------------ */
  const LAYERS = [
    {
      index: '01',
      title: 'Input Layer',
      sub: 'Resized & normalized RGB sign image',
      shape: '32 × 32 × 3',
      kicker: 'Stage 01 · Input Preprocessing',
      role: 'Standardized Input',
      act: 'Scale [0, 1]',
      desc: 'Every GTSRB traffic sign crop is resized to 32×32 pixels across 3 color channels and normalized to the [0, 1] range so gradient updates remain numerically stable.',
      code: `# Input tensor specification\ninput_shape = (32, 32, 3)\nX = X.astype("float32") / 255.0`
    },
    {
      index: '02',
      title: 'Conv2D Layers (3×3 Filters)',
      sub: 'Automatic edge, color, shape & pattern extraction',
      shape: '3×3 · ReLU',
      kicker: 'Stage 02 · Feature Extraction',
      role: 'Spatial Filters',
      act: 'ReLU Activation',
      desc: 'Convolutional layers slide learnable 3×3 kernels across the sign image to capture low-level edges and color borders first, then higher-level numbers, arrows, and symbols.',
      code: `model.add(Conv2D(32, (3, 3),\n    activation="relu",\n    input_shape=(32, 32, 3)))\nmodel.add(Conv2D(64, (3, 3),\n    activation="relu"))`
    },
    {
      index: '03',
      title: 'MaxPooling Layers',
      sub: 'Spatial downsampling & translation resilience',
      shape: 'Pool 2 × 2',
      kicker: 'Stage 03 · Dimensionality Reduction',
      role: 'Subsampling',
      act: 'Max (2×2)',
      desc: 'MaxPooling preserves the strongest detected feature activations while shrinking spatial dimensions—reducing computation and improving robustness to small shifts and rotation.',
      code: `model.add(MaxPooling2D(pool_size=(2, 2)))\n# Keeps strongest local feature responses\n# while lowering parameter count`
    },
    {
      index: '04',
      title: 'Flatten Layer',
      sub: 'Converts 2D feature maps into a 1D vector',
      shape: '1D Vector',
      kicker: 'Stage 04 · Bridge Layer',
      role: 'Reshape',
      act: 'None (Tensor Op)',
      desc: 'Transforms the multi-channel spatial feature maps learned by the convolutional blocks into a single contiguous feature vector suitable for fully connected Dense classification.',
      code: `model.add(Flatten())\n# Bridges spatial conv feature maps\n# to fully connected classifier head`
    },
    {
      index: '05',
      title: 'Dense + Dropout Layers',
      sub: 'High-level reasoning & overfitting control',
      shape: 'Dropout 0.3–0.5',
      kicker: 'Stage 05 · Classification Head',
      role: 'Regularized Fusion',
      act: 'ReLU + Dropout',
      desc: 'Fully connected layers combine learned shapes, colors, and symbols to separate visually similar classes. Dropout randomly disables neurons during training (0.3–0.5 recommended) to curb overfitting.',
      code: `model.add(Dense(128, activation="relu"))\nmodel.add(Dropout(0.4))  # 0.3–0.5 recommended`
    },
    {
      index: '06',
      title: 'Softmax Output Layer',
      sub: 'Probability distribution across 43 classes',
      shape: '43 Classes',
      kicker: 'Stage 06 · Multi-Class Prediction',
      role: 'Class Probabilities',
      act: 'Softmax',
      desc: 'Produces normalized probabilities summing to 1.0 over all 43 GTSRB classes. Trained with Adam optimizer and Categorical Crossentropy loss for 15 epochs at batch size 32.',
      code: `model.add(Dense(43, activation="softmax"))\nmodel.compile(\n    optimizer="adam",\n    loss="categorical_crossentropy",\n    metrics=["accuracy"]\n)`
    }
  ];

  /* ------------------------------------------------------------------------
     3. Hyperparameter Data (Exact Section 7.1 Details)
     ------------------------------------------------------------------------ */
  const HYPERPARAMS = [
    {
      id: 'lr', name: 'Learning Rate', best: '0.001', range: 'Options: 0.1, 0.01, 0.001, 0.0001',
      tag: 'Best for CNN',
      desc: 'Controls how quickly the CNN adjusts its weights during backpropagation after each batch.',
      bullets: ['Too high → training diverges or oscillates wildly.', 'Too low → model trains very slowly or gets stuck in suboptimal minima.', 'Recommended starting point for CNNs on GTSRB: 0.001 with Adam.']
    },
    {
      id: 'batch', name: 'Batch Size', best: '32 or 64', range: 'Options: 16, 32, 64, 128',
      tag: 'Best for GTSRB',
      desc: 'Number of traffic sign images processed simultaneously in one gradient update step.',
      bullets: ['Small batch → more stable generalization but slower per-epoch runtime.', 'Large batch → faster GPU throughput but can generalize less accurately.', 'Report baseline trained with Batch Size 32.']
    },
    {
      id: 'epochs', name: 'Number of Epochs', best: '20–30 (Tuned)', range: 'Options: 10–50 · Report run: 15',
      tag: 'Use Early Stopping',
      desc: 'One complete pass through the entire training dataset. Stop early once validation accuracy plateaus.',
      bullets: ['Baseline report model achieved 94% accuracy in 15 epochs.', 'Tuning guidance recommends exploring 20–30 epochs with early stopping to avoid overfitting.']
    },
    {
      id: 'optimizer', name: 'Optimizer', best: 'Adam', range: 'Options: SGD, RMSProp, Adam',
      tag: 'Fast + Stable',
      desc: 'Algorithm governing adaptive parameter updates to minimize categorical crossentropy loss.',
      bullets: ['SGD and RMSProp provide classic baselines.', 'Adam delivers fast, stable convergence and was used in the final model.']
    },
    {
      id: 'dropout', name: 'Dropout Rate', best: '0.3 – 0.5', range: 'Typical range: 0.1 – 0.5',
      tag: 'Overfitting Control',
      desc: 'Randomly disables a fraction of neurons during each training step so the network cannot memorize single pixels.',
      bullets: ['Critical when classifying visually similar red-bordered signs.', 'Recommended tuning range: 0.3 to 0.5 in dense classifier layers.']
    },
    {
      id: 'kernel', name: 'Kernel (Filter) Size', best: '3 × 3', range: 'Common: 3×3 (best), 5×5 (slower)',
      tag: 'Spatial Precision',
      desc: 'Dimensions of the sliding convolution window scanning each 32×32 sign crop.',
      bullets: ['3×3 filters capture fine symbol details efficiently with fewer parameters.', '5×5 filters cover wider context but increase training latency.']
    },
    {
      id: 'activation', name: 'Activation Function', best: 'ReLU + Softmax', range: 'Hidden: ReLU · Output: Softmax',
      tag: 'Non-Linearity',
      desc: 'Introduces non-linear decision boundaries in hidden layers and outputs calibrated class probabilities.',
      bullets: ['ReLU accelerates training by avoiding vanishing gradients in positive regions.', 'Softmax converts raw logits into 43 GTSRB class probabilities.']
    },
    {
      id: 'scheduler', name: 'LR Scheduler', best: 'ReduceLROnPlateau', range: 'Step decay · Exponential decay',
      tag: 'Adaptive Decay',
      desc: 'Automatically lowers the learning rate whenever validation loss stops improving over consecutive epochs.',
      bullets: ['Helps settle smoothly into deeper loss minima during later epochs.', 'Alternatives include Step Decay and Exponential Decay schedules.']
    }
  ];

  const CFG_PROFILES = {
    baseline: 'Report Baseline: Adam · LR = 0.001 · Batch = 32 · Epochs = 15 · Categorical Crossentropy · ReLU + Softmax → Achieved 94% test accuracy.',
    tuned: 'Recommended Tuned Profile: Adam · LR = 0.001 (ReduceLROnPlateau) · Batch = 32/64 · Epochs = 20–30 w/ Early Stopping · Dropout = 0.3–0.5 · 3×3 kernels.',
    fast: 'Fast Exploration (Random Search example): LR = 0.001 · Batch = 64 · Dropout = 0.4 — ideal balance for rapid tuning on medium-sized datasets like GTSRB.'
  };

  /* ------------------------------------------------------------------------
     4. Exact References (IEEE & APA from Section 9)
     ------------------------------------------------------------------------ */
  const REFS = {
    ieee: [
      `[1] Y. LeCun, L. Bottou, Y. Bengio, and P. Haffner, “Gradient-based learning applied to document recognition,” Proc. IEEE, vol. 86, no. 11, pp. 2278–2324, 1998.`,
      `[2] A. Krizhevsky, I. Sutskever, and G. E. Hinton, “ImageNet classification with deep convolutional neural networks,” Advances in Neural Information Processing Systems, vol. 25, pp. 1097–1105, 2012.`,
      `[3] S. Hochreiter and J. Schmidhuber, “Long short-term memory,” Neural Computation, vol. 9, no. 8, pp. 1735–1780, 1997.`,
      `[4] K. He, X. Zhang, S. Ren, and J. Sun, “Deep residual learning for image recognition,” in Proc. IEEE Conf. Comput. Vis. Pattern Recognit. (CVPR), 2016, pp. 770–778.`,
      `[5] S. Ioffe and C. Szegedy, “Batch normalization: Accelerating deep network training by reducing internal covariate shift,” in Proc. Int. Conf. Mach. Learn. (ICML), 2015, pp. 448–456.`,
      `[6] GTSRB Dataset — Available: https://www.kaggle.com/`,
      `[7] TensorFlow — Available: https://www.tensorflow.org/`,
      `[8] PyTorch — Available: https://pytorch.org/`
    ],
    apa: [
      `LeCun, Y., Bottou, L., Bengio, Y., & Haffner, P. (1998). Gradient-based learning applied to document recognition. Proceedings of the IEEE, 86(11), 2278–2324.`,
      `Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). ImageNet classification with deep convolutional neural networks. Advances in Neural Information Processing Systems, 25, 1097–1105.`,
      `Hochreiter, S., & Schmidhuber, J. (1997). Long short-term memory. Neural Computation, 9(8), 1735–1780.`,
      `He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep residual learning for image recognition. Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR), 770–778.`,
      `Ioffe, S., & Szegedy, C. (2015). Batch normalization: Accelerating deep network training by reducing internal covariate shift. Proceedings of the International Conference on Machine Learning (ICML), 448–456.`,
      `Dataset: German Traffic Sign Recognition Benchmark (GTSRB) – Available at: https://www.kaggle.com/`,
      `Tools: TensorFlow – https://www.tensorflow.org/`,
      `Tools: PyTorch – https://pytorch.org/`
    ]
  };

  /* ------------------------------------------------------------------------
     Utility: Toast Notification
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  /* ------------------------------------------------------------------------
     Header Scroll, Mobile Menu & Hero Box Toggle
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const heroFrame = document.getElementById('heroFrame');
  const toggleBoxesBtn = document.getElementById('toggleBoxesBtn');
  toggleBoxesBtn.addEventListener('click', () => {
    const hidden = heroFrame.classList.toggle('boxes-hidden');
    toggleBoxesBtn.textContent = hidden ? 'Show Boxes' : 'Hide Boxes';
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     Sign Gallery + Filtering
     ------------------------------------------------------------------------ */
  const signGallery = document.getElementById('signGallery');
  function renderGallery(filter = 'all') {
    const items = filter === 'all' ? SIGNS : SIGNS.filter(s => s.category === filter);
    signGallery.innerHTML = items.map(s => `
      <button type="button" class="sign-tile" data-sign-id="${s.id}" title="Load ${s.name} into Interactive Lab">
        ${s.svg}
        <div class="sign-tile-name">${s.name}</div>
        <div class="sign-tile-cat">Class ${s.classId} · ${s.category}</div>
      </button>
    `).join('');

    signGallery.querySelectorAll('.sign-tile').forEach(tile => {
      tile.addEventListener('click', () => {
        selectLabSign(tile.dataset.signId);
        document.getElementById('lab').scrollIntoView({ behavior: 'smooth' });
        showToast(`Loaded "${SIGNS.find(x => x.id === tile.dataset.signId).name}" into Vision Lab`);
      });
    });
  }
  renderGallery();

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  /* ------------------------------------------------------------------------
     Architecture Explorer
     ------------------------------------------------------------------------ */
  const layerFlow = document.getElementById('layerFlow');
  function selectLayer(idx) {
    const l = LAYERS[idx];
    document.querySelectorAll('.layer-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
    document.getElementById('inspKicker').textContent = l.kicker;
    document.getElementById('inspTitle').textContent = l.title;
    document.getElementById('inspDesc').textContent = l.desc;
    document.getElementById('inspRole').textContent = l.role;
    document.getElementById('inspAct').textContent = l.act;
    document.getElementById('inspCode').textContent = l.code;
  }

  layerFlow.innerHTML = LAYERS.map((l, i) => `
    <button type="button" class="layer-btn ${i === 0 ? 'active' : ''}" data-layer="${i}" role="option">
      <span class="layer-index">${l.index}</span>
      <div>
        <div class="layer-title">${l.title}</div>
        <div class="layer-sub">${l.sub}</div>
      </div>
      <span class="layer-shape">${l.shape}</span>
    </button>
  `).join('');

  layerFlow.querySelectorAll('.layer-btn').forEach(btn => {
    btn.addEventListener('click', () => selectLayer(Number(btn.dataset.layer)));
  });
  selectLayer(0);

  /* ------------------------------------------------------------------------
     Interactive Vision Lab — Tabs, Preprocessing Canvas & Upload
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.lab-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.lab-tab').forEach(t => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.lab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${target}`));
    });
  });

  const canvasOrig = document.getElementById('canvasOriginal');
  const ctxOrig = canvasOrig.getContext('2d', { willReadFrequently: true });
  const canvasProc = document.getElementById('canvasProcessed');
  const ctxProc = canvasProc.getContext('2d', { willReadFrequently: true });
  const offscreen = document.createElement('canvas');
  offscreen.width = 256;
  offscreen.height = 256;
  const ctxOff = offscreen.getContext('2d');

  const controls = {
    rotate: document.getElementById('sRotate'),
    zoom: document.getElementById('sZoom'),
    bright: document.getElementById('sBright'),
    blur: document.getElementById('sBlur'),
    noise: document.getElementById('sNoise'),
    shift: document.getElementById('sShift'),
    grid: document.getElementById('toggleGrid')
  };

  let activeLabSignId = 'stop';
  let activeImage = new Image();
  let imageReady = false;
  let customUpload = false;

  const labSignPicker = document.getElementById('labSignPicker');
  labSignPicker.innerHTML = SIGNS.slice(0, 6).map(s => `
    <button type="button" class="pick-sign-btn ${s.id === activeLabSignId ? 'active' : ''}" data-pick="${s.id}" title="${s.name}">
      ${s.svg}
    </button>
  `).join('');

  labSignPicker.querySelectorAll('.pick-sign-btn').forEach(btn => {
    btn.addEventListener('click', () => selectLabSign(btn.dataset.pick));
  });

  function loadSvgSignIntoCanvas(signId) {
    const sign = SIGNS.find(s => s.id === signId) || SIGNS[0];
    const svgBlob = new Blob([sign.svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      activeImage = img;
      imageReady = true;
      customUpload = false;
      document.getElementById('origMeta').textContent = `${sign.name} · 256×256`;
      renderPreprocess();
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  function selectLabSign(signId) {
    activeLabSignId = signId;
    labSignPicker.querySelectorAll('.pick-sign-btn').forEach(b => b.classList.toggle('active', b.dataset.pick === signId));
    loadSvgSignIntoCanvas(signId);
  }

  document.getElementById('uploadImage').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        activeImage = img;
        imageReady = true;
        customUpload = true;
        labSignPicker.querySelectorAll('.pick-sign-btn').forEach(b => b.classList.remove('active'));
        document.getElementById('origMeta').textContent = `Uploaded · ${img.naturalWidth}×${img.naturalHeight}`;
        renderPreprocess();
        showToast('Custom image loaded for preprocessing preview');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  function renderPreprocess() {
    if (!imageReady) return;
    const rot = Number(controls.rotate.value);
    const zoom = Number(controls.zoom.value);
    const bright = Number(controls.bright.value);
    const blur = Number(controls.blur.value);
    const noise = Number(controls.noise.value);
    const shift = Number(controls.shift.value);

    document.getElementById('oRotate').textContent = `${rot}°`;
    document.getElementById('oZoom').textContent = `${zoom.toFixed(2)}×`;
    document.getElementById('oBright').textContent = `${bright.toFixed(2)}×`;
    document.getElementById('oBlur').textContent = `${blur.toFixed(1)} px`;
    document.getElementById('oNoise').textContent = `${noise}%`;
    document.getElementById('oShift').textContent = `${shift} px`;

    // Clear subtle roadway-like background so lighting affects scene naturally
    ctxOff.save();
    ctxOff.fillStyle = customUpload ? '#1e293b' : '#cbd5e1';
    ctxOff.fillRect(0, 0, 256, 256);
    ctxOff.translate(128 + shift, 128);
    ctxOff.rotate((rot * Math.PI) / 180);
    ctxOff.scale(zoom, zoom);
    ctxOff.filter = `brightness(${bright}) blur(${blur}px)`;

    if (customUpload) {
      const ratio = Math.max(256 / activeImage.width, 256 / activeImage.height);
      const dw = activeImage.width * ratio;
      const dh = activeImage.height * ratio;
      ctxOff.drawImage(activeImage, -dw / 2, -dh / 2, dw, dh);
    } else {
      ctxOff.drawImage(activeImage, -96, -96, 192, 192);
    }
    ctxOff.restore();

    ctxOrig.clearRect(0, 0, 256, 256);
    ctxOrig.drawImage(offscreen, 0, 0);

    // Optional deterministic-ish sensor noise
    if (noise > 0) {
      const imgData = ctxOrig.getImageData(0, 0, 256, 256);
      const d = imgData.data;
      const amp = noise * 2.2;
      for (let i = 0; i < d.length; i += 4) {
        const n = (Math.sin(i * 12.9898) * 43758.5453) % 1;
        const delta = (n - 0.5) * 2 * amp;
        d[i] = Math.min(255, Math.max(0, d[i] + delta));
        d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + delta));
        d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + delta));
      }
      ctxOrig.putImageData(imgData, 0, 0);
    }

    // Downsample to exact 32x32 tensor preview
    ctxProc.imageSmoothingEnabled = true;
    ctxProc.imageSmoothingQuality = 'high';
    ctxProc.clearRect(0, 0, 32, 32);
    ctxProc.drawImage(canvasOrig, 0, 0, 32, 32);

    // Compute normalized [0,1] tensor statistics
    const small = ctxProc.getImageData(0, 0, 32, 32).data;
    let sumR = 0, sumG = 0, sumB = 0;
    const totalPx = 32 * 32;
    for (let i = 0; i < small.length; i += 4) {
      sumR += small[i] / 255;
      sumG += small[i + 1] / 255;
      sumB += small[i + 2] / 255;
    }
    const meanR = sumR / totalPx;
    const meanG = sumG / totalPx;
    const meanB = sumB / totalPx;
    const luma = 0.299 * meanR + 0.587 * meanG + 0.114 * meanB;

    document.getElementById('tMeanR').textContent = meanR.toFixed(2);
    document.getElementById('tMeanG').textContent = meanG.toFixed(2);
    document.getElementById('tMeanB').textContent = meanB.toFixed(2);
    document.getElementById('tLuma').textContent = luma.toFixed(2);

    // Optional faint grid overlay on processed preview (scaled via CSS border look)
    const procCanvas = document.getElementById('canvasProcessed');
    if (controls.grid.checked) {
      procCanvas.style.backgroundImage = 'linear-gradient(rgba(15,23,42,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.22) 1px, transparent 1px)';
      procCanvas.style.backgroundSize = 'calc(100% / 32) calc(100% / 32)';
      // Re-draw slightly transparent only visually if desired via CSS outline
      procCanvas.style.outline = '2px solid #1D4ED8';
      const stage = procCanvas.parentElement;
      stage.style.position = 'relative';
      let gridOverlay = stage.querySelector('.px-grid-overlay');
      if (!gridOverlay) {
        gridOverlay = document.createElement('div');
        gridOverlay.className = 'px-grid-overlay';
        gridOverlay.style.cssText = 'position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(15,23,42,0.18) 1px, transparent 1px),linear-gradient(90deg, rgba(15,23,42,0.18) 1px, transparent 1px);background-size:calc(100% / 16) calc(100% / 16);';
        stage.appendChild(gridOverlay);
      }
      gridOverlay.style.display = 'block';
    } else {
      procCanvas.style.outline = 'none';
      const gridOverlay = procCanvas.parentElement.querySelector('.px-grid-overlay');
      if (gridOverlay) gridOverlay.style.display = 'none';
    }

    // Lighting / Distortion risk indicator linking directly to report observations
    const riskBanner = document.getElementById('riskBanner');
    const riskText = document.getElementById('riskText');
    riskBanner.className = 'risk-banner';
    if (bright < 0.6 || blur >= 2.2 || noise >= 20) {
      riskBanner.classList.add('danger');
      riskText.innerHTML = '<strong>High misclassification risk:</strong> Severe low lighting, blur, or noise reduces symbol edge contrast—matching the report’s observation of minor errors under poor lighting.';
    } else if (Math.abs(rot) >= 14 || bright < 0.8 || blur >= 1.0 || noise >= 10) {
      riskBanner.classList.add('warn');
      riskText.innerHTML = '<strong>Challenging augmentation:</strong> Rotation, haze, or mild dimming forces the CNN to rely on learned shape/color invariance rather than crisp pixel templates.';
    } else {
      riskText.innerHTML = '<strong>Good visibility:</strong> Balanced lighting and sharp edges allow CNN Conv2D filters to cleanly extract shape, border color, and symbol patterns.';
    }
  }

  Object.values(controls).forEach(el => el.addEventListener('input', renderPreprocess));

  const PRESETS = {
    clean: { rotate: 0, zoom: 1, bright: 1, blur: 0, noise: 0, shift: 0 },
    dark: { rotate: 0, zoom: 1, bright: 0.45, blur: 0.4, noise: 12, shift: 0 },
    blur: { rotate: -6, zoom: 1.05, bright: 0.95, blur: 2.6, noise: 6, shift: 8 },
    rotated: { rotate: 18, zoom: 0.92, bright: 1.05, blur: 0, noise: 0, shift: -10 },
    random: () => ({
      rotate: Math.round((Math.random() * 44) - 22),
      zoom: Number((0.86 + Math.random() * 0.34).toFixed(2)),
      bright: Number((0.6 + Math.random() * 0.75).toFixed(2)),
      blur: Number((Math.random() * 2.2).toFixed(1)),
      noise: Math.round(Math.random() * 18),
      shift: Math.round((Math.random() * 32) - 16)
    })
  };

  document.querySelectorAll('.preset-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = typeof PRESETS[btn.dataset.preset] === 'function'
        ? PRESETS[btn.dataset.preset]()
        : PRESETS[btn.dataset.preset];
      controls.rotate.value = p.rotate;
      controls.zoom.value = p.zoom;
      controls.bright.value = p.bright;
      controls.blur.value = p.blur;
      controls.noise.value = p.noise;
      controls.shift.value = p.shift;
      renderPreprocess();
    });
  });

  loadSvgSignIntoCanvas(activeLabSignId);

  /* ------------------------------------------------------------------------
     Tab 2: Simulated Softmax Classifier Walkthrough
     ------------------------------------------------------------------------ */
  let simSignId = 'stop';
  let simCond = 'clear';
  const simSignPicker = document.getElementById('simSignPicker');
  simSignPicker.innerHTML = SIGNS.slice(0, 5).map(s => `
    <button type="button" class="pick-sign-btn ${s.id === simSignId ? 'active' : ''}" data-sim-pick="${s.id}" title="${s.name}">
      ${s.svg}
    </button>
  `).join('');

  function renderSoftmaxSim() {
    const sign = SIGNS.find(s => s.id === simSignId) || SIGNS[0];
    const stage = document.getElementById('simSignStage');
    stage.innerHTML = sign.svg;
    stage.className = 'sim-sign-stage ' + (simCond === 'clear' ? '' : simCond);
    document.getElementById('simSelectedName').textContent = `${sign.name} (Class ${sign.classId})`;

    const rows = sign.sim[simCond];
    const topProb = rows[0][1];
    document.getElementById('softmaxBars').innerHTML = rows.map(([label, prob], idx) => `
      <div>
        <div class="sm-row-head">
          <strong>${label}</strong>
          <span>${prob.toFixed(1)}%</span>
        </div>
        <div class="sm-track">
          <div class="sm-fill ${idx === 0 ? (prob >= 80 ? 'top' : 'warn') : ''}" style="width:${prob}%"></div>
        </div>
      </div>
    `).join('');

    const insight = document.getElementById('simInsight');
    insight.className = 'risk-banner ' + (topProb >= 85 ? '' : topProb >= 70 ? 'warn' : 'danger');
    if (simCond === 'clear') {
      insight.innerHTML = `<strong>High confidence (${topProb.toFixed(1)}%):</strong> Clear lighting highlights distinct color borders and symbols—matching the report’s strong accuracy on Stop, Speed Limit, and No Entry.`;
    } else if (simCond === 'dim') {
      insight.innerHTML = `<strong>Reduced confidence (${topProb.toFixed(1)}%):</strong> Dim lighting compresses color contrast, causing probability mass to leak toward visually similar red-bordered signs.`;
    } else {
      insight.innerHTML = `<strong>Blur &amp; angle impact (${topProb.toFixed(1)}%):</strong> Fine inner digits (like 30 vs 50 vs 80) soften under motion blur, explaining minor misclassifications noted in Section 6.`;
    }
  }

  simSignPicker.querySelectorAll('.pick-sign-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      simSignId = btn.dataset.simPick;
      simSignPicker.querySelectorAll('.pick-sign-btn').forEach(b => b.classList.toggle('active', b.dataset.simPick === simSignId));
      renderSoftmaxSim();
    });
  });

  document.querySelectorAll('[data-cond]').forEach(btn => {
    btn.addEventListener('click', () => {
      simCond = btn.dataset.cond;
      document.querySelectorAll('[data-cond]').forEach(b => b.classList.toggle('active', b === btn));
      renderSoftmaxSim();
    });
  });
  renderSoftmaxSim();

  /* ------------------------------------------------------------------------
     Illustrative Training Curves (SVG)
     ------------------------------------------------------------------------ */
  const EPOCHS = Array.from({ length: 15 }, (_, i) => i + 1);
  const CURVES = {
    accuracy: {
      title: 'Illustrative Training & Validation Accuracy (15 Epochs)',
      yMin: 0.4,
      yMax: 1.0,
      yLabels: ['40%', '55%', '70%', '85%', '100%'],
      train: [0.52, 0.70, 0.79, 0.84, 0.88, 0.90, 0.92, 0.935, 0.946, 0.953, 0.959, 0.964, 0.968, 0.971, 0.974],
      val:   [0.61, 0.74, 0.81, 0.85, 0.88, 0.895, 0.91, 0.918, 0.925, 0.930, 0.933, 0.936, 0.938, 0.939, 0.940],
      trainLabel: 'Training Accuracy (illustrative)',
      valLabel: 'Validation / Test Trend (~94% final)',
      cTrain: '#1D4ED8',
      cVal: '#059669'
    },
    loss: {
      title: 'Illustrative Training & Validation Loss (15 Epochs)',
      yMin: 0,
      yMax: 1.8,
      yLabels: ['0.0', '0.45', '0.90', '1.35', '1.80'],
      train: [1.62, 1.05, 0.74, 0.56, 0.43, 0.35, 0.29, 0.24, 0.20, 0.17, 0.15, 0.13, 0.12, 0.11, 0.10],
      val:   [1.34, 0.88, 0.65, 0.50, 0.41, 0.36, 0.32, 0.29, 0.27, 0.25, 0.24, 0.23, 0.22, 0.215, 0.21],
      trainLabel: 'Training Loss (illustrative)',
      valLabel: 'Validation Loss (steady decrease)',
      cTrain: '#DC2626',
      cVal: '#D97706'
    }
  };

  function renderChart(mode = 'accuracy') {
    const cfg = CURVES[mode];
    document.getElementById('chartTitle').textContent = cfg.title;
    const W = 640, H = 270;
    const pad = { l: 48, r: 22, t: 18, b: 34 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;

    const xOf = i => pad.l + (i / (EPOCHS.length - 1)) * pw;
    const yOf = v => pad.t + (1 - (v - cfg.yMin) / (cfg.yMax - cfg.yMin)) * ph;

    const gridLines = cfg.yLabels.map((lbl, idx) => {
      const y = pad.t + (1 - idx / 4) * ph;
      return `
        <line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="${idx === 0 ? '' : '4 4'}"/>
        <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748B">${lbl}</text>
      `;
    }).join('');

    const xTicks = [0, 2, 4, 6, 8, 10, 12, 14].map(i => `
      <text x="${xOf(i)}" y="${H - 10}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748B">E${EPOCHS[i]}</text>
    `).join('');

    const pathOf = arr => arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`).join(' ');
    const lastValX = xOf(14);
    const lastValY = yOf(cfg.val[14]);
    const endLabel = mode === 'accuracy' ? '94%' : '0.21';

    document.getElementById('trainingChart').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${cfg.title}">
        ${gridLines}
        ${xTicks}
        <path d="${pathOf(cfg.train)}" fill="none" stroke="${cfg.cTrain}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${pathOf(cfg.val)}" fill="none" stroke="${cfg.cVal}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 4"/>
        <circle cx="${lastValX}" cy="${lastValY}" r="5.5" fill="${cfg.cVal}" stroke="#FFFFFF" stroke-width="2"/>
        <text x="${lastValX - 8}" y="${lastValY - 12}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="${cfg.cVal}">${endLabel}</text>
      </svg>
    `;

    document.getElementById('chartLegend').innerHTML = `
      <span class="legend-item"><span class="legend-swatch" style="background:${cfg.cTrain}"></span>${cfg.trainLabel}</span>
      <span class="legend-item"><span class="legend-swatch" style="background:${cfg.cVal}"></span>${cfg.valLabel}</span>
    `;
  }
  renderChart('accuracy');

  document.querySelectorAll('[data-chart]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-chart]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderChart(btn.dataset.chart);
    });
  });

  /* ------------------------------------------------------------------------
     Hyperparameter Hub
     ------------------------------------------------------------------------ */
  const hpGrid = document.getElementById('hpGrid');
  function selectHP(id) {
    const hp = HYPERPARAMS.find(x => x.id === id);
    hpGrid.querySelectorAll('.hp-card').forEach(c => c.classList.toggle('active', c.dataset.hp === id));
    document.getElementById('hpTag').textContent = hp.tag;
    document.getElementById('hpDetailTitle').textContent = `${hp.name} — ${hp.best}`;
    document.getElementById('hpDetailDesc').textContent = hp.desc;
    document.getElementById('hpDetailList').innerHTML = hp.bullets.map(b => `<li>${b}</li>`).join('');
  }

  hpGrid.innerHTML = HYPERPARAMS.map((hp, i) => `
    <button type="button" class="hp-card ${i === 0 ? 'active' : ''}" data-hp="${hp.id}">
      <div class="hp-name">${hp.name}</div>
      <div class="hp-best">${hp.best}</div>
      <div class="hp-range">${hp.range}</div>
    </button>
  `).join('');

  hpGrid.querySelectorAll('.hp-card').forEach(btn => {
    btn.addEventListener('click', () => selectHP(btn.dataset.hp));
  });
  selectHP('lr');

  const cfgSummary = document.getElementById('cfgSummary');
  cfgSummary.textContent = CFG_PROFILES.baseline;
  document.querySelectorAll('.cfg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cfg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      cfgSummary.textContent = CFG_PROFILES[btn.dataset.cfg];
    });
  });

  /* ------------------------------------------------------------------------
     References Switcher & Copy Buttons
     ------------------------------------------------------------------------ */
  let currentRefMode = 'ieee';
  const refList = document.getElementById('refList');

  function linkify(text) {
    return text.replace(/(https?:\/\/[^\s]+)/g, url => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
  }

  function renderRefs(mode) {
    currentRefMode = mode;
    const list = REFS[mode];
    refList.innerHTML = list.map((entry, idx) => `
      <div class="ref-item">
        <div class="ref-text">${linkify(entry)}</div>
        <button type="button" class="copy-btn" data-copy-idx="${idx}">Copy</button>
      </div>
    `).join('');

    refList.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => copyText(list[Number(btn.dataset.copyIdx)], 'Citation copied'));
    });
  }

  async function copyText(str, okMsg) {
    try {
      await navigator.clipboard.writeText(str);
      showToast(okMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = str;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(okMsg);
    }
  }

  document.querySelectorAll('[data-ref]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-ref]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderRefs(btn.dataset.ref);
    });
  });

  document.getElementById('copyAllRefs').addEventListener('click', () => {
    copyText(REFS[currentRefMode].join('\n\n'), `All ${currentRefMode.toUpperCase()} citations copied`);
  });

  renderRefs('ieee');

  /* ------------------------------------------------------------------------
     Smooth Scroll Active Nav Highlight
     ------------------------------------------------------------------------ */
  const sectionIds = ['overview', 'pipeline', 'architecture', 'lab', 'results', 'tuning', 'future', 'team'];
  const navSpy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.querySelectorAll('a').forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) navSpy.observe(el);
  });
})();
