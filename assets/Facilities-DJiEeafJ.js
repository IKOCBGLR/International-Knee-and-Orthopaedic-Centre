import{n as e,t}from"./index-DziLHqic.js";var n=t(),r=[{id:`mri`,title:`Magnetic Resonance Imaging (MRI)`,desc:`Our advanced 3T MRI suite delivers exceptional image resolution for accurate diagnosis of soft tissue injuries, joint problems, and spine conditions. It offers a wider bore for patient comfort, reducing claustrophobia and scan times.`,img:`mri.png`},{id:`xray`,title:`Digital X-RAY`,desc:`State-of-the-art digital radiography systems provide instantaneous, high-definition skeletal images with significantly lower radiation doses compared to traditional X-rays. Crucial for immediate fracture assessment and joint evaluations.`,img:`xray.png`},{id:`ct`,title:`CT Scan`,desc:`High-resolution multi-slice CT scanning enables detailed 3D cross-sectional imaging of bones and joints. This is essential for complex trauma planning, robotic surgery templating, and identifying subtle fractures not visible on standard X-rays.`,img:`ct_scan.png`},{id:`ultrasound`,title:`Diagnostic Ultrasound`,desc:`Advanced musculoskeletal ultrasound provides real-time, dynamic imaging of muscles, tendons, and ligaments. It is highly effective for diagnosing sports injuries, guiding injections accurately, and assessing tissue inflammation without radiation.`,img:`ultrasound.png`},{id:`echo`,title:`Echocardiography (ECHO)`,desc:`Our comprehensive diagnostic center includes high-end Echocardiography to evaluate heart function. This is a critical component of pre-anaesthesia checkups to ensure patient safety before any major orthopaedic or joint replacement surgery.`,img:`echo.png`},{id:`ecg`,title:`Electrocardiogram (ECG)`,desc:`Rapid and precise ECG monitoring is available for assessing cardiac rhythm and electrical activity. Essential for preoperative cardiac clearance and continuous monitoring of patient vitals in emergencies and intensive care.`,img:`ecg.png`}];function i(){return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`style`,{children:`
        .facilities-grid {
          display: grid;
          gap: 40px;
          margin-top: 40px;
        }
        .facility-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: center;
          background: #fff;
          border-radius: var(--r-xl);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
        }
        .facility-row:nth-child(even) {
          direction: rtl;
        }
        .facility-row:nth-child(even) > div {
          direction: ltr;
        }
        .fac-img {
          width: 100%;
          height: 400px;
          object-fit: cover;
        }
        .fac-content {
          padding: 40px;
        }
        .fac-content h3 {
          font-size: 28px;
          color: var(--navy-800);
          margin-bottom: 16px;
        }
        .fac-content p {
          font-size: 16px;
          color: var(--ink-500);
          line-height: 1.6;
        }
        @media (max-width: 900px) {
          .facility-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .facility-row:nth-child(even) {
            direction: ltr;
          }
          .fac-img {
            height: 300px;
          }
        }
      `}),(0,n.jsx)(`section`,{className:`page-banner`,children:(0,n.jsxs)(`div`,{className:`container`,children:[(0,n.jsxs)(`div`,{className:`crumb`,children:[(0,n.jsx)(e,{to:`/`,children:`Home`}),(0,n.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{width:`12px`,height:`12px`},children:(0,n.jsx)(`polyline`,{points:`9 18 15 12 9 6`})}),(0,n.jsx)(e,{to:`/about`,children:`About IKOC`}),(0,n.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{width:`12px`,height:`12px`},children:(0,n.jsx)(`polyline`,{points:`9 18 15 12 9 6`})}),(0,n.jsx)(`span`,{children:`Facilities`})]}),(0,n.jsx)(`h1`,{children:`Advanced Diagnostic Facilities`}),(0,n.jsx)(`p`,{className:`lead`,children:`State-of-the-art imaging and diagnostic technology enabling precision orthopaedic care and comprehensive patient evaluation under one roof.`})]})}),(0,n.jsx)(`section`,{style:{background:`var(--bg-soft)`},children:(0,n.jsx)(`div`,{className:`container`,children:(0,n.jsx)(`div`,{className:`facilities-grid`,children:r.map((e,t)=>(0,n.jsxs)(`div`,{className:`facility-row`,id:e.id,children:[(0,n.jsx)(`img`,{className:`fac-img`,src:`./assets/${e.img}`,alt:e.title}),(0,n.jsxs)(`div`,{className:`fac-content`,children:[(0,n.jsx)(`h3`,{children:e.title}),(0,n.jsx)(`p`,{children:e.desc})]})]},t))})})})]})}export{i as default};