export const DTM_ERAS = {
    class1_90s: {
      name: "Class 1 Era (90s)",
      years: "1993-1996",
      description: "Silhouette racing cars with extreme aerodynamics",
      championshipCars: [
        {
          year: 1993,
          car: "Alfa Romeo 155 V6 TI",
          driver: "Nicola Larini",
          manufacturer: "Alfa Romeo",
          model: "dtm_alfa155.glb",
          color: "#C8102E",
          stats: {
            power: 420,
            weight: 1040,
            topSpeed: 290,
            acceleration: 3.5,
            wins: 8,
            poles: 6
          }
        },
        {
          year: 1996,
          car: "Opel Calibra V6",
          driver: "Manuel Reuter",
          manufacturer: "Opel",
          model: "opel_calibra_dtm.glb",
          color: "#FFC845",
          stats: {
            power: 400,
            weight: 1050,
            topSpeed: 285,
            acceleration: 3.6,
            wins: 7,
            poles: 5
          }
        }
      ],
      iconicTracks: ["Hockenheimring", "Nürburgring", "Avus"]
    },
    
    gt3_era: {
      name: "GT3 Era",
      years: "2021-Present",
      description: "GT3-spec cars, customer teams, manufacturer diversity",
      championshipCars: [
        {
          year: 2024,
          car: "Porsche 911 GT3 R",
          driver: "Thomas Preining",
          manufacturer: "Porsche",
          model: "porsche_992_gt3r_rexy.glb",
          color: "#D5001C",
          stats: {
            power: 550,
            weight: 1300,
            topSpeed: 310,
            acceleration: 3.2,
            wins: 12,
            poles: 9
          }
        }
      ],
      iconicTracks: ["Hockenheimring", "Nürburgring", "Red Bull Ring", "Zandvoort"]
    }
  }