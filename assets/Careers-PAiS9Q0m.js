import{a as e,n as t,o as n,t as r}from"./index-DziLHqic.js";var i=n(e(),1),a=r(),o={clinical:[{title:`Shoulder Surgeon`,role:`Lead & Build Shoulder Unit`,requirements:[`MS/DNB Orthopaedics + Fellowship (Shoulder/Sports Medicine)`,`6–10+ years experience`,`Expertise in shoulder arthroscopy & replacement`,`Strong clinical & surgical skills`,`Patient-first approach`]},{title:`Senior Registrar – Orthopaedics`,eligibility:[`MBBS + MS/DNB (Orthopaedics)`,`2–5 years Post-PG experience`,`Valid medical registration`],skills:[`Trauma & Emergency management`,`Joint replacement / Arthroscopy exposure`,`Strong patient handling & documentation`],additional:`Work on advanced orthopaedic cases`},{title:`Orthopaedic Trauma Surgeon`,requirements:[`MS/DNB Orthopaedics`,`6–10 years experience`,`Strong trauma & fracture management`,`Expertise in emergency & elective surgeries`,`Patient care & coordination skills`],additional:`Handle high-impact trauma cases`}],tech:[{title:`Biomedical Engineer`,skills:[`Medical equipment maintenance & troubleshooting`,`Experience with hospital biomedical systems`,`Preventive maintenance & calibration`,`Knowledge of healthcare safety standards`,`Coordination with clinical & OT teams`]}],operations:[{title:`HR Recruiter – Healthcare`,requirements:[`7–10 years HR experience`,`Hospital/Healthcare background (mandatory)`,`Strong in recruitment & SOP creation`,`Knowledge of payroll & compliance`,`Familiar with HRMS tools`]},{title:`Front Desk – Patient Care Relations Associate`,skills:[`Patient interaction & coordination`,`Billing, registration & appointments`,`Handling calls & front desk operations`],eligibility:[`Graduate / PUC / Undergrad`,`0–3 years experience (Freshers can apply)`,`Strong communication skills (Kannada, English, Hindi)`]}]};function s(){let[e,n]=(0,i.useState)(`clinical`);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`style`,{children:`
        .universal-apply-container {
          max-width: 900px;
          margin: 0 auto;
        }
        .dept-tags-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin: 36px 0 40px;
        }
        .dept-tag-card {
          background: var(--bg-soft);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          padding: 24px;
          text-align: left;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .dept-tag-card:hover {
          background: #fff;
          border-color: var(--blue-300);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
        .dept-tag-card.active {
          background: var(--blue-700);
          border-color: var(--blue-700);
          color: white;
          box-shadow: var(--shadow-md);
        }
        .dept-tag-card.active h4, .dept-tag-card.active p, .dept-tag-card.active svg {
          color: white;
        }
        .dept-tag-card h4 {
          font-size: 16px;
          margin: 0 0 8px;
          color: var(--navy-800);
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .dept-tag-card p {
          font-size: 13px;
          color: var(--ink-500);
          margin: 0;
          line-height: 1.4;
        }
        .dept-tag-card svg {
          color: var(--blue-700);
          flex-shrink: 0;
        }
        .jobs-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .job-card {
          background: #fff;
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          padding: 32px;
          box-shadow: var(--shadow-sm);
          text-align: left;
        }
        .job-card h3 {
          margin: 0 0 16px 0;
          font-size: 20px;
          color: var(--navy-800);
        }
        .job-card h5 {
          font-size: 14px;
          color: var(--navy-700);
          margin: 0 0 8px 0;
        }
        .job-card ul {
          margin: 0 0 20px 0;
          padding-left: 20px;
          color: var(--ink-500);
          font-size: 14px;
          line-height: 1.5;
        }
        .job-card ul li {
          margin-bottom: 4px;
        }
        .job-card p.additional {
          font-size: 14px;
          color: var(--ink-500);
          font-weight: 500;
          margin-bottom: 20px;
        }
        @media (max-width: 768px) {
          .dept-tags-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
        @media (max-width: 600px) {
          .job-card {
            padding: 24px 20px;
          }
        }
        
        /* Careers Hero Flex Layout */
        .careers-hero-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 48px;
        }
        .careers-hero-text {
          flex: 1;
          text-align: left;
        }
        .careers-hero-card {
          flex-shrink: 0;
          width: 360px;
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid var(--border);
          border-left: 4px solid #25D366;
          border-radius: var(--r-xl);
          padding: 24px;
          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.03);
          backdrop-filter: blur(8px);
          display: flex;
          flex-direction: column;
          gap: 14px;
          align-items: flex-start;
          text-align: left;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .careers-hero-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 25px -5px rgba(0,0,0,0.08), 0 10px 10px -5px rgba(0,0,0,0.04);
        }
        .careers-hero-card h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 600;
          color: var(--navy-800);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .careers-hero-card p {
          margin: 0;
          font-size: 14px;
          color: var(--ink-500);
          line-height: 1.5;
        }
        .careers-hero-card .wa-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #25D366;
          color: #fff;
          font-weight: 600;
          font-size: 14.5px;
          padding: 11px 16px;
          border-radius: var(--r-lg);
          text-decoration: none;
          width: 100%;
          transition: background 0.2s ease, transform 0.1s ease;
          border: none;
          box-shadow: 0 4px 12px rgba(37, 211, 102, 0.25);
        }
        .careers-hero-card .wa-btn:hover {
          background: #128C7E;
        }
        .careers-hero-card .wa-btn:active {
          transform: scale(0.98);
        }
        .careers-hero-card .wa-btn svg {
          fill: currentColor;
          width: 18px;
          height: 18px;
        }
        .careers-hero-card .wa-num-text {
          font-size: 12px;
          color: var(--ink-400);
          margin-top: -2px;
          align-self: center;
        }
        @media (max-width: 992px) {
          .careers-hero-flex {
            flex-direction: column;
            align-items: stretch;
            gap: 32px;
          }
          .careers-hero-card {
            width: 100%;
            max-width: 480px;
          }
        }
      `}),(0,a.jsx)(`section`,{className:`page-banner`,children:(0,a.jsx)(`div`,{className:`container`,children:(0,a.jsxs)(`div`,{className:`careers-hero-flex`,children:[(0,a.jsxs)(`div`,{className:`careers-hero-text`,children:[(0,a.jsxs)(`div`,{className:`crumb`,children:[(0,a.jsx)(t,{to:`/`,children:`Home`}),(0,a.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{width:`12px`,height:`12px`},children:(0,a.jsx)(`polyline`,{points:`9 18 15 12 9 6`})}),(0,a.jsx)(t,{to:`/about`,children:`About IKOC`}),(0,a.jsx)(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{width:`12px`,height:`12px`},children:(0,a.jsx)(`polyline`,{points:`9 18 15 12 9 6`})}),(0,a.jsx)(`span`,{children:`Careers`})]}),(0,a.jsx)(`h1`,{children:`Build a career where every day, you help someone move better.`}),(0,a.jsx)(`p`,{className:`lead`,children:`IKOC is more than a hospital, it's a community of clinicians, technologists and patient-care specialists obsessed with orthopaedic outcomes. Join us.`})]}),(0,a.jsxs)(`div`,{className:`careers-hero-card`,children:[(0,a.jsxs)(`h3`,{children:[(0,a.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,a.jsx)(`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2`}),(0,a.jsx)(`circle`,{cx:`8.5`,cy:`7`,r:`4`}),(0,a.jsx)(`line`,{x1:`20`,y1:`8`,x2:`20`,y2:`14`}),(0,a.jsx)(`line`,{x1:`23`,y1:`11`,x2:`17`,y2:`11`})]}),`Join Us`]}),(0,a.jsx)(`p`,{children:`Share your resume to our WhatsApp number to discuss active career opportunities immediately.`}),(0,a.jsxs)(`a`,{className:`wa-btn`,href:`https://wa.me/919972946104?text=Hi%20IKOC%20HR%2C%20I%20am%20interested%20in%20career%20opportunities%20at%20IKOC%20and%20wanted%20to%20share%20my%20resume.`,target:`_blank`,rel:`noopener noreferrer`,children:[(0,a.jsx)(`svg`,{viewBox:`0 0 24 24`,children:(0,a.jsx)(`path`,{d:`M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.456h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z`})}),`Share Resume`]}),(0,a.jsx)(`span`,{className:`wa-num-text`,children:`WhatsApp: +91 99729 46104`})]})]})})}),(0,a.jsx)(`section`,{style:{background:`var(--bg-soft)`},children:(0,a.jsxs)(`div`,{className:`container`,children:[(0,a.jsxs)(`div`,{className:`section-head`,children:[(0,a.jsx)(`div`,{className:`eyebrow`,children:`Why IKOC`}),(0,a.jsx)(`h2`,{children:`A place where clinical excellence meets a kind culture`})]}),(0,a.jsxs)(`div`,{className:`grid grid-3`,children:[(0,a.jsxs)(`div`,{className:`card`,children:[(0,a.jsx)(`div`,{className:`c-icn`,children:(0,a.jsx)(`svg`,{width:`28`,height:`28`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:(0,a.jsx)(`path`,{d:`M22 12h-4l-3 9L9 3l-3 9H2`})})}),(0,a.jsx)(`h3`,{children:`Work alongside experts`}),(0,a.jsx)(`p`,{children:`Our consultants regularly train international fellows. You'll learn by working with the best in orthopaedic care.`})]}),(0,a.jsxs)(`div`,{className:`card`,children:[(0,a.jsx)(`div`,{className:`c-icn`,children:(0,a.jsxs)(`svg`,{width:`28`,height:`28`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:[(0,a.jsx)(`rect`,{x:`3`,y:`8`,width:`18`,height:`12`,rx:`3`}),(0,a.jsx)(`circle`,{cx:`9`,cy:`14`,r:`1.2`,fill:`currentColor`}),(0,a.jsx)(`circle`,{cx:`15`,cy:`14`,r:`1.2`,fill:`currentColor`}),(0,a.jsx)(`path`,{d:`M9 18h6`}),(0,a.jsx)(`path`,{d:`M12 3v5`}),(0,a.jsx)(`circle`,{cx:`12`,cy:`3`,r:`1.2`,fill:`currentColor`})]})}),(0,a.jsx)(`h3`,{children:`Cutting-edge technology`}),(0,a.jsx)(`p`,{children:`From CUVIS robotics to surgical navigation, you'll get hands-on with the most advanced platforms in India.`})]}),(0,a.jsxs)(`div`,{className:`card alt`,children:[(0,a.jsx)(`div`,{className:`c-icn`,children:(0,a.jsx)(`svg`,{width:`28`,height:`28`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:(0,a.jsx)(`path`,{d:`M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z`})})}),(0,a.jsx)(`h3`,{children:`A culture that cares`}),(0,a.jsx)(`p`,{children:`Generous PTO, paid further-education, mental-health support, and a leadership that listens.`})]})]})]})}),(0,a.jsx)(`section`,{children:(0,a.jsxs)(`div`,{className:`container`,children:[(0,a.jsxs)(`div`,{className:`section-head center`,children:[(0,a.jsx)(`div`,{className:`eyebrow`,children:`Careers`}),(0,a.jsx)(`h2`,{children:`Open Positions`}),(0,a.jsx)(`p`,{className:`lead`,style:{maxWidth:`650px`,margin:`0 auto`},children:`Select a department below to view our current openings and apply online.`})]}),(0,a.jsxs)(`div`,{className:`universal-apply-container`,children:[(0,a.jsxs)(`div`,{className:`dept-tags-grid`,children:[(0,a.jsxs)(`div`,{className:`dept-tag-card ${e===`clinical`?`active`:``}`,onClick:()=>n(`clinical`),children:[(0,a.jsxs)(`h4`,{children:[(0,a.jsx)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:(0,a.jsx)(`path`,{d:`M22 12h-4l-3 9L9 3l-3 9H2`})}),`Clinical & Nursing`]}),(0,a.jsx)(`p`,{children:`Opportunities for consultants, specialists, clinical fellows, OT nurses, ward nurses, and physiotherapists.`})]}),(0,a.jsxs)(`div`,{className:`dept-tag-card ${e===`tech`?`active`:``}`,onClick:()=>n(`tech`),children:[(0,a.jsxs)(`h4`,{children:[(0,a.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:[(0,a.jsx)(`rect`,{x:`2`,y:`3`,width:`20`,height:`14`,rx:`2`,ry:`2`}),(0,a.jsx)(`line`,{x1:`8`,y1:`21`,x2:`16`,y2:`21`}),(0,a.jsx)(`line`,{x1:`12`,y1:`17`,x2:`12`,y2:`21`})]}),`Tech & Engineering`]}),(0,a.jsx)(`p`,{children:`Opportunities in robotic surgery engineering, medical technology maintenance, and digital health platforms.`})]}),(0,a.jsxs)(`div`,{className:`dept-tag-card ${e===`operations`?`active`:``}`,onClick:()=>n(`operations`),children:[(0,a.jsxs)(`h4`,{children:[(0,a.jsxs)(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:[(0,a.jsx)(`path`,{d:`M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2`}),(0,a.jsx)(`circle`,{cx:`9`,cy:`7`,r:`4`}),(0,a.jsx)(`path`,{d:`M23 21v-2a4 4 0 0 0-3-3.87`}),(0,a.jsx)(`path`,{d:`M16 3.13a4 4 0 0 1 0 7.75`})]}),`Operations & Admin`]}),(0,a.jsx)(`p`,{children:`Opportunities in patient coordination, guest relations, hospital operations, marketing, and management.`})]})]}),(0,a.jsx)(`div`,{className:`jobs-list`,children:o[e].map((e,t)=>(0,a.jsxs)(`div`,{className:`job-card`,children:[(0,a.jsx)(`h3`,{children:e.title}),e.role&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`h5`,{children:`Role:`}),(0,a.jsx)(`p`,{className:`additional`,style:{margin:`0 0 16px 0`,color:`var(--ink-500)`},children:e.role})]}),e.requirements&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`h5`,{children:`Job Requirements:`}),(0,a.jsx)(`ul`,{children:e.requirements.map((e,t)=>(0,a.jsx)(`li`,{children:e},t))})]}),e.eligibility&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`h5`,{children:`Eligibility:`}),(0,a.jsx)(`ul`,{children:e.eligibility.map((e,t)=>(0,a.jsx)(`li`,{children:e},t))})]}),e.skills&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`h5`,{children:`Key Skills:`}),(0,a.jsx)(`ul`,{children:e.skills.map((e,t)=>(0,a.jsx)(`li`,{children:e},t))})]}),e.additional&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`h5`,{children:`Additional:`}),(0,a.jsx)(`p`,{className:`additional`,children:e.additional})]}),(0,a.jsx)(`a`,{className:`btn btn-primary`,href:`https://docs.google.com/forms/d/e/1FAIpQLSdULwR6kFvrPMSLuNEnivQl_zDKZo-M9LFcWpFUUO-Bc6FnpA/viewform`,target:`_blank`,rel:`noopener noreferrer`,children:`Apply Now`})]},t))})]})]})})]})}export{s as default};