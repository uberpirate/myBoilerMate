const boilerData = {
  viessmann: {
    name: "Viessmann",
    models: {
      "Vitodens 100-W": { type:"Combi/System", output:"19–35 kW", efficiency:"94%", warranty:"Up to 12 years", notes:"Very common, quiet" },
      "Vitodens 200-W": { type:"Combi/System", output:"up to 150 kW", efficiency:"Modulating", warranty:"Up to 12 years", notes:"High-end" }
    }
  },
  vaillant: {
    name: "Vaillant",
    models: {
      "ecoTEC Plus": { type:"Combi/System", output:"25–40 kW", efficiency:"89–94%", warranty:"Up to 10 years", notes:"Very popular" },
      "ecoFIT Pure": { type:"Combi/System", output:"25–35 kW", efficiency:"A-rated", warranty:"Up to 10 years", notes:"Budget range" }
    }
  }
  // Add more manufacturers here whenever you want
};