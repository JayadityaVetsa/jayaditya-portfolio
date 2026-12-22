export const profile = {
  name: 'Jayaditya Vetsa',
  email: 'jayadityavetsa@utexas.edu',
  resume: '/resume/jayaditya-vetsa-resume.pdf',
  github: 'https://github.com/JayadityaVetsa',
  linkedin: 'https://www.linkedin.com/in/jayaditya-vetsa-21b20b285',
}

export type Measurement = {
  title: string
  takeaway: string
  explanation: string
  unit: 'N' | 'cm' | 's' | '%' | '°'
  labels: [string, string]
  values: [number, number]
  scope: string
}

type Study = {
  id: string
  institution: string
  date: string
  title: string
  summary: string
  notes: string[]
  plots: Measurement[]
}

export const studies: Study[] = [
  {
    id: 'aibo',
    institution: 'UT Austin HRC · Zifan Xu',
    date: 'Oct 2026 – present',
    title: 'Motion and touch control for Aibo',
    summary: 'I trained Aibo to press more gently during a handshake. It passed all 17 simulation tests, including three where nobody took its paw. On the physical robot, I ran an existing walking controller for 10.5 seconds and brought Aibo back to a steady stance.',
    notes: [
      'I started with imitation learning, then trained the handshake with PPO on a Lonestar6 A100 and exported it to ONNX. In the nominal simulation, peak paw force fell from 4.62 N with fixed gains to 2.99 N with the learned policy.',
      'For the walking test, I connected an existing ONNX gait policy to Aibo’s ROS 2 SDK and ran the control loop at 100 Hz.',
      'For steering, I combined odometry with inertial measurements. Across 14 matched MuJoCo scenarios, the controller reduced RMS lateral error by 86%.',
      'I also mapped three motion-capture clips of real dogs onto Aibo’s joints. On the main clip, estimated foot slip during stance fell from 40.4 to 0.30 mm/s. All three stayed within joint limits.',
    ],
    plots: [
      {
        title: 'Handshake force', takeaway: '35% less force at peak contact',
        explanation: 'This measures the hardest push during one simulated handshake, in newtons (N). With the same hand motion, the trained controller reduced that peak by 1.63 N. The 17 tests cover a wider set of conditions.',
        unit: 'N', labels: ['Fixed controller settings', 'Trained controller'], values: [4.62, 2.99],
        scope: 'One standard handshake in simulation',
      },
      {
        title: 'Steering accuracy', takeaway: '86% less sideways drift',
        explanation: 'I measured how far Aibo strayed to the side of its intended path. The root mean square (RMS) gives larger deviations more weight. I compared both controllers in the same 14 simulated scenarios.',
        unit: 'cm', labels: ['Original controller', 'With steering corrections'], values: [21.3, 3.0],
        scope: 'Distance off course across 14 simulations',
      },
    ],
  },
  {
    id: 'concert',
    institution: 'UT Dallas · Prof. Vibhav Gogate',
    date: 'May 2026 – present',
    title: 'Planning a handoff between robots',
    summary: 'For CONCERT, I worked on getting two moving robots to pass an object without colliding. I used how far each robot moved to rule out unnecessary collision checks. The software found the same paths in about 4 seconds instead of 36.',
    notes: [
      'I’m an undergraduate research assistant at UT Dallas. For CONCERT (CuMultiRobotTO), I worked on trajectory optimization and continuous collision checks. The moving handoff ran in MuJoCo. Our preprint is in preparation.',
      'Screening robot pairs by displacement skipped 94% of exhaustive collision scans. The 9.1× speedup applies to the optimization step alone.',
      'During a transfer, the position of one robot relative to the other matters. Bounding that relative motion with splines cut the number of intervals to check from 399 to 29. Overall verification time fell by 51%.',
      'In a separate benchmark on an NVIDIA A40, I cut end-to-end handoff planning time from 11.10 to 4.94 seconds. In recovery tests, the planner certified 16 of 16 perturbed handoffs, up from 14.',
      'When a path changes locally, most of the previous checks still hold. My CUDA implementation skipped 19.1 million of 28.7 million evaluations across four trials. The certified trajectories matched byte for byte.',
      'I also put two planners behind one interface for planning and exporting trajectories, with 44 passing regression tests.',
    ],
    plots: [
      {
        title: 'Path optimization', takeaway: '9.1× faster with identical paths',
        explanation: 'This times the software that improves the paths. It saved 31.70 seconds by skipping pairs that could not collide. It does not measure how quickly the robots physically move.',
        unit: 's', labels: ['Checking every pair', 'Skipping unnecessary checks'], values: [35.61, 3.91],
        scope: 'Time spent optimizing the paths',
      },
      {
        title: 'Handoff checks', takeaway: '23.3× faster handoff checks',
        explanation: 'I checked how the robots moved relative to each other. That reduced the time intervals to examine from 399 to 29. The bars cover one part of verification. The entire verification process took 51% less time.',
        unit: 's', labels: ['Original check', 'Using relative motion'], values: [2.33, 0.10],
        scope: 'Time to verify the transfer itself',
      },
      {
        title: 'Path repairs', takeaway: '52% less time to fix and recheck',
        explanation: 'When one segment of a path changed, I reused earlier checks for the unaffected segments. The bars time both the repair and the follow-up checks on a CPU in a separate benchmark.',
        unit: 's', labels: ['Rechecking the full path', 'Reusing earlier checks'], values: [31.94, 15.25],
        scope: 'Repair and verification time on a CPU',
      },
    ],
  },
  {
    id: 'mimicscene',
    institution: 'UT Dallas · Prof. Vibhav Gogate',
    date: '2026 · ongoing',
    title: 'Tracking a robot arm in 3D',
    summary: 'When a robot arm moves, estimates of where it is can drift. For MimicScene, I used the camera images to correct those estimates. Across six synthetic videos, the average distance between the tracked points and their true positions fell by 21%.',
    notes: [
      'I follow 11,264 points on the robot’s surface in each video using Point4D and a CAD model. I added the image corrections with PyTorch and OpenCV.',
      'In a separate pose test, mean absolute angular error fell from 19.99° to 2.01° across 793 frames from 12 unseen episodes.',
      'MimicScene is still in progress. My work on Franka Panda manipulation in Isaac Sim includes aligning coordinate frames, solving inverse kinematics, checking collisions and integrating four imitation learning policies.',
    ],
    plots: [
      {
        title: '3D tracking accuracy', takeaway: '51 of 100 points within 5 cm, up from 36',
        explanation: 'I counted a point as close if it was within 5 cm of its true position. The share rose from 36% to 51%, a gain of 15 percentage points. The 21% reduction in average distance is a separate measure of the same six videos.',
        unit: '%', labels: ['Original tracking', 'With camera corrections'], values: [36, 51],
        scope: 'Share within 5 cm across 6 synthetic videos',
      },
      {
        title: 'Arm orientation', takeaway: 'About 90% less angle error',
        explanation: 'This separate test measures how far the estimated angle was from the actual angle, averaged across 793 frames from 12 previously unseen sequences. Smaller angles mean closer estimates.',
        unit: '°', labels: ['Original estimate', 'Improved estimate'], values: [19.99, 2.01],
        scope: 'Average angle error across 793 frames',
      },
    ],
  },
]

export const papers = [
  { title: 'PUF authentication', status: 'Accepted at IEEE MCSoC · Publication pending' },
  { title: 'Immune phenotypes and survival in lung adenocarcinoma', status: 'Zenodo preprint · Jul 2026', href: 'https://doi.org/10.5281/zenodo.21630124', repo: 'luad-immune-phenotyping' },
  { title: 'NOVA · Neurodegenerative disease detection from 2D MRI', status: 'TechRxiv preprint · 2025', href: 'https://www.techrxiv.org/users/935305/articles/1305840-nova-a-deep-learning-based-tool-for-early-detection-and-biomarker-inference-of-neurodegenerative-diseases-using-2d-mri' },
  { title: 'How source credibility affects stock price forecasts', status: 'TechRxiv preprint · 2025', href: 'https://www.techrxiv.org/users/935305/articles/1311773-the-impact-of-sentiment-source-credibility-on-lstm-based-stock-price-prediction' },
]

export type Project = {
  title: string
  period: string
  summary: string
  repo: string
  extra?: [string, string]
}

export const spline: Project = {
  title: 'SplineFlow-Panda',
  period: 'Aug 2026',
  summary: 'I gave a simulated robot arm five seconds to finish a ten-second path. I kept the MuJoCo controller at 100 Hz and changed how I sent commands. On both layouts, the arm missed the final target with step commands and reached it with a smooth B-spline.',
  repo: 'SplineFlow-Panda',
  extra: ['Dashboard', 'https://splineflow-panda-z8mhg6j3bgnwsxlinc6rpy.streamlit.app/'],
}

export const patchProof: Project = {
  title: 'PatchProof',
  period: 'Jun – Jul 2026',
  summary: 'Would the new test have caught the original bug? PatchProof runs it in two separate Git worktrees. A useful regression test fails on the old code and passes after the fix.',
  repo: 'PatchProof',
  extra: ['npm', 'https://www.npmjs.com/package/@jayadityavetsa/patchproof'],
}

export const orderBook: Project = {
  title: 'Limit order book simulator',
  period: 'Jun – Nov 2026',
  summary: 'I used the queues at eight price levels to forecast where the price would be 20 events later. The strategy trades only when the forecast covers the spread, fees and a safety margin. I tested it on 400 simulated runs.',
  repo: 'queue-reactive-limit-order-book-market-simulator',
}

export const finDash: Project = {
  title: 'FinDash',
  period: 'Mar 2026 – present',
  summary: 'I built a research notebook that turns SEC filings into five-year forecasts. Change a growth assumption and the cash flows and valuation update together. Python cells run in your browser.',
  repo: 'FinDashDesign',
  extra: ['Open FinDash', 'https://fin-dash-design-ad43.vercel.app/'],
}

export const drone: Project = {
  title: 'AI Grand Prix drone',
  period: 'Summer 2026 – present',
  summary: 'The yellow dots are the four corners my drone uses to estimate the gate’s position. I’m combining that camera estimate with motion sensor readings to steer through the course in simulation.',
  repo: 'AiGP-drone-comp',
}

export const sphereShield: Project = {
  title: 'Robot SphereShield',
  period: 'Jul 2026',
  summary: 'I modeled a robot arm with 61 spheres to spot collisions. In 20,000 simulated poses, it caught all 2,479 collisions and flagged 1,144 safe poses by mistake.',
  repo: 'Robot-SphereShield',
}

export const archive: Project[] = [
  {
    title: 'RTL FIFO Check', period: 'Oct 2026', repo: 'rtl-fifo-check',
    summary: 'I checked a four-slot hardware queue against a C model. A bug I added on purpose dropped an incoming value when a full queue received a read and a write together.',
  },
  {
    title: 'Statistical arbitrage', period: 'Jun 2026', repo: 'cross-sectional-statistical-arbitrage',
    summary: 'I tested whether stocks that moved out of step with the market would move back. The simulator tracks how trading costs affect the result.',
  },
  {
    title: 'Action recognition', period: 'Apr 2026', repo: 'AvaActionRecognition',
    summary: 'Can you tell someone is walking from a single frame? I compared two models on 15 kinds of actions from the AVA dataset.',
  },
  {
    title: 'Identity gateway', period: '2026', repo: 'secure-fastapi-identity-gateway',
    summary: 'I built a FastAPI service that checks who’s signed in and which records they can see.',
  },
  {
    title: 'Gridwatch AI', period: '2026', repo: 'Gridwatch-AI',
    summary: 'A map of the U.S. power grid with a three-day risk outlook based on electricity demand and weather.',
  },
  {
    title: 'QuantifyIQ', period: '2024 – 2026', repo: 'quant-iq-vision-08',
    summary: 'I co-founded this portfolio analysis app and built charts, simulations and historical stress tests.',
  },
  {
    title: 'Financial Tools AI', period: '2024 – 2025', repo: 'FinancialTools',
    summary: 'I co-founded a free site where new investors could try valuation models. It reached 20,000 monthly users and appeared in the Young Investors Society newsletter.',
    extra: ['Live site', 'https://financetoolsai.pythonanywhere.com/'],
  },
]
