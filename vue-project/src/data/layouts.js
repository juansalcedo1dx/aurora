// layouts.js
// export const layouts = {
//     homeLayout: {
//       header: [
//         { zona: 'zh1', idCE: 'ce-002' },
//         { zona: 'zh2', idCE: 'ce-004' },
//         { zona: 'zh3', idCE: 'ce-005' },
//         { zona: 'zh4', idCE: 'ce-003' },
//         { zona: 'zh5', idCE: 'ce-001' }
//       ],
//       main: [
//         { zona: 'zh1', idCE: 'ce-001' },
//         { zona: 'zh2', idCE: 'ce-002' },
//         { zona: 'zh3', idCE: 'ce-005' }
//       ],
//       footer: [
//         { zona: 'zh1', idCE: 'ce-002' },
//         { zona: 'zh2', idCE: 'ce-004' },
//         { zona: 'zh3', idCE: 'ce-003' }
//       ]
//     },
  
//     dashboardLayout: {
//       header: [
//         { zona: 'zh1', idCE: 'ce-005' },
//         { zona: 'zh2', idCE: 'ce-003' }
//       ],
//       main: [
//         { zona: 'zh1', idCE: 'ce-004' },
//         { zona: 'zh2', idCE: 'ce-001' }
//       ],
//       footer: [
//         { zona: 'zh1', idCE: 'ce-002' }
//       ]
//     }
//   }
  // layouts.js
export const layouts = {
  homeLayout: {
    cssFile: '/src/data/homeLayout.css', // archivo CSS externo
    header: [
      { zona: 'zh1', idCE: 'ce-002' },
      { zona: 'zh2', idCE: 'ce-004' },
      { zona: 'zh3', idCE: 'ce-005' },
      { zona: 'zh4', idCE: 'ce-003' },
      { zona: 'zh5', idCE: 'ce-001' }
    ],
    main: [
      { zona: 'zh1', idCE: 'ce-001' },
      { zona: 'zh2', idCE: 'ce-002' },
      { zona: 'zh3', idCE: 'ce-005' }
    ],
    footer: [
      { zona: 'zh1', idCE: 'ce-002' },
      { zona: 'zh2', idCE: 'ce-004' },
      { zona: 'zh3', idCE: 'ce-003' }
    ]
  },

  dashboardLayout: {
    cssFile: '/src/data/dashboardLayout.css',
    header: [
      { zona: 'zh1', idCE: 'ce-005' },
      { zona: 'zh2', idCE: 'ce-003' }
    ],
    main: [
      { zona: 'zh1', idCE: 'ce-004' },
      { zona: 'zh2', idCE: 'ce-001' }
    ],
    footer: [
      { zona: 'zh1', idCE: 'ce-002' }
    ]
  }
}
