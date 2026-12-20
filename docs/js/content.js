export const projects={
 jacket:{
  name:'Hydrodynamic loading',label:'Imperial College London · Group project',
  paragraphs:[
   "The study examined how waves and a steady current load a four-legged offshore jacket. With 30 metres between columns, the wave reaches different parts of the structure at different times.",
   "My contribution covered the preliminary analysis, visualisation and simulation support. The team calculated drag and inertia from the flow normal to each member, then summed the moments about the seabed at each instant.",
   "This approach preserves the phase differences between members. The resulting peak overturning moment was compared at water depths of 40 and 42 metres."
  ]
 },
 bridge:{
  name:'Bridge deck CFD',label:'Imperial College London · Team first prize',
  paragraphs:[
   "Our Imperial team won first prize for a computational fluid dynamics study comparing three bridge deck designs with a baseline in a 25 m/s wind.",
   "My contribution focused on extracting lift and drag histories from OpenFOAM. Consistent reference dimensions and an averaging interval that excluded the initial transient were essential for a fair comparison.",
   "The lift histories were particularly revealing. Even when mean lift is close to zero, vortex shedding can subject a deck to substantial alternating loads."
  ]
 },
 solver:{
  name:'Navier–Stokes solver',label:'Numerical methods · In development',
  paragraphs:[
   "This small incompressible flow solver is being developed to examine how pressure corrections enforce conservation of mass across a computational grid.",
   "The first validation study will compare velocity profiles with a two-dimensional benchmark. Local mass imbalance will also be checked on successively finer grids.",
   "The next test will examine how grid resolution and time step affect the predicted frequency of vortex shedding in a separated wake."
  ]
 },
 flunav:{
  name:'Flunav',label:'Marine autonomy · In development',
  paragraphs:[
   "Flunav explores whether a physics-informed language model can translate a seabed survey brief into a route that an underwater vehicle can complete safely within its energy budget.",
   "The proposed model will account for currents, vehicle speed and energy use. A central question is how to revise the route when a stronger current makes full coverage impractical.",
   "In simulation, Flunav and a conventional planner will be given the same survey under a range of currents. Performance will be assessed by area missed, energy consumed and battery reserve on return."
  ]
 },
 flusim:{
  name:'Flusim',label:'Marine simulation · Design stage',
  paragraphs:[
   "Flusim is a proposed simulation environment for surface craft and underwater vehicles. Its purpose is to make sea conditions repeatable so that changes in vehicle behaviour can be traced to their cause.",
   "Separate models for the vehicle, controller and surrounding flow would allow developers to vary one component while keeping the others fixed.",
   "The first planned study will test Flunav across progressively stronger cross-currents. The aim is to identify when gaps appear in survey coverage or the vehicle begins using energy reserved for its return."
  ]
 },
 fluidmec:{
  name:'Fluidmec',label:'Scientific Python · Published on PyPI',
  paragraphs:[
   "Fluidmec is an open-source Python library developed during my MSc to make routine fluid mechanics calculations easier to reproduce and verify.",
   "The package covers dimensionless numbers, hydrostatics, pipe and open-channel flow, and linear wave theory. For a given wave period and water depth, it can solve the dispersion relation and calculate phase and group speeds.",
   "The wave calculations illustrate how physical limits can be used to test software. In deep water, group speed approaches half the phase speed. In shallow water, the two converge."
  ],links:[['Source code','https://github.com/Soham-Banerjee-web/fluidmec'],['PyPI','https://pypi.org/project/Fluidmec/'],['Documentation','https://soham-banerjee-web.github.io/fluidmec/']]
 },
 academy:{
  name:'EFM Academy',label:'Learning tools · Personal project',
  paragraphs:[
   "EFM Academy began as a collection of study notes during my MSc. Particular attention is given to the algebra often condensed into the phrase “it follows that”.",
   "In wave loading, for example, a velocity used in a force calculation can be traced back to the wave potential from which it was derived.",
   "This independent resource also covers computational fluid dynamics, buoyancy-driven flows and sediment transport, with revision material organised by topic."
  ],links:[['Explore EFM Academy','https://soham-banerjee-web.github.io/efm-academy/']]
 },
 fluidein:{
  name:'Fluidein',label:'Independent engineering projects',
  paragraphs:[
   "Fluidein brings together my independent work in scientific computing, marine mission planning and simulation.",
   "Fluidmec provides the underlying engineering calculations and is available on PyPI. Flunav is being developed for mission planning, while Flusim is at the design stage.",
   "The long-term goal is a sea trial in which the predicted and recorded tracks can be compared, with enough information to explain where and why they diverge."
  ],links:[['Visit Fluidein','https://fluidein.com/']]
 }
}
