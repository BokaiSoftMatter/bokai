// 在列表中添加论文，可选填 doi 和 pdf 字段。详见 README.md。
const publications = [
  {
    "title": "Chain Dynamics and Rheological Response of Active Polymer Melts",
    "authors": "Y Guo, X Wang*, B K Zhang*",
    "journal": "",
    "year": null,
    "status": "submitted"
  },
  {
    "title": "Spontaneous phase transition in bacterial polar fluids",
    "authors": "H Tan, B K Zhang*, S Guo*",
    "journal": "",
    "year": null,
    "status": "submitted",
    "doi": "10.21203/rs.3.rs-7760051/v1"
  },
  {
    "title": "External dissipation controls propulsion and chirality of a flagellated bacterium through interfacial mobility",
    "authors": "C Yuan, X Wang*, B K Zhang*",
    "journal": "Phys. Rev. E 114(6), 065409 (2026)",
    "year": 2026,
    "status": "published",
    "selected": true,
    "selectedOrder": 3,
    "doi": "10.1103/zc35-hb3p"
  },
  {
    "title": "Self-interaction controls vortex scale in soliton mergers",
    "authors": "Y Zeng, B K Zhang*, J Chen*",
    "journal": "Phys. Rev. D, 113, 103043 (2026)",
    "year": 2026,
    "status": "published"
  },
  {
    "title": "Bacterial turbulence at compressible fluid interfaces",
    "authors": "Y Yin, B K Zhang*, H P Zhang, S Guo*",
    "journal": "Phys. Rev. Lett., 136, 138301 (2026)",
    "year": 2026,
    "status": "published",
    "selected": true,
    "selectedOrder": 1,
    "doi": "10.1103/ww6w-f94m"
  },
  {
    "title": "Chain ends excite polymer cooperative motion",
    "authors": "Q Xu, Z Wu, K Randazzo, W-S Xu, B K Zhang*, R D Priestley*, B Zuo*",
    "journal": "Sci. Adv., 11, eaea0786 (2025)",
    "year": 2025,
    "status": "published",
    "selected": true,
    "selectedOrder": 2,
    "doi": "10.1126/sciadv.aea0786"
  },
  {
    "title": "Crowding accelerates the rotation of a bacterial rotor",
    "authors": "H X Huang#, B K Zhang#, S Guo*",
    "journal": "J. Fluid Mech. 994, A12 (2024)",
    "year": 2024,
    "status": "published",
    "selected": true,
    "selectedOrder": 4,
    "doi": "10.1017/jfm.2024.725"
  },
  {
    "title": "Activity-induced stiffness, entanglement network and dynamic slowdown in unentangled semidilute polymer solutions",
    "authors": "J Li, B K Zhang*, Z-Y Wang*",
    "journal": "Soft Matter 20, 5174–5182 (2024)",
    "year": 2024,
    "status": "published"
  },
  {
    "title": "Conformational and static properties of tagged chains in solvents: effect of chain connectivity in solvent molecules",
    "authors": "H Y Li, B K Zhang*, Z-Y Wang*",
    "journal": "Soft Matter 20, 3073 (2024)",
    "year": 2024,
    "status": "published"
  },
  {
    "title": "Initial-state dependence of phase behaviors in a dense active system",
    "authors": "L Chen*, B K Zhang, Z C Tu",
    "journal": "Chin. Phys. B 32, 086401 (2023)",
    "year": 2023,
    "status": "published"
  },
  {
    "title": "Glass formation in mechanically interlocked ring polymers: the role of induced chain stiffness",
    "authors": "J Li, B K Zhang*, Y-S Li*",
    "journal": "Macromolecules 56, 2, 589–600 (2023)",
    "year": 2023,
    "status": "published",
    "selected": true,
    "selectedOrder": 5,
    "doi": "10.1021/acs.macromol.2c01368"
  },
  {
    "title": "Intrinsic spin, valley and piezoelectric polarizations in room-temperature ferrovalley Janus TiXY (XY = SCl and SeBr) monolayers",
    "authors": "K Sheng, H-K Yuan, B K Zhang*",
    "journal": "Nanoscale 14, 15156–15164 (2022)",
    "year": 2022,
    "status": "published"
  },
  {
    "title": "Strain-engineered topological phase transitions in ferrovalley 2H-RuCl₂ monolayer",
    "authors": "K Sheng, B K Zhang, H-K Yuan, Z-Y Wang*",
    "journal": "Phys. Rev. B 105, 195312 (2022)",
    "year": 2022,
    "status": "published"
  },
  {
    "title": "Dissecting the co-segregation probability from genome architecture mapping",
    "authors": "L Liu*, X-M Cao, B K Zhang, C Hyeon*",
    "journal": "Biophys. J. 121, 20 (2022)",
    "year": 2022,
    "status": "published"
  },
  {
    "title": "An effective and efficient model of the near field hydrodynamic interactions for active suspensions of bacteria",
    "authors": "B K Zhang, P Leishangthem, Y Ding*, X-L Xu*",
    "journal": "Proc. Natl. Acad. Sci. USA 118, e2100145118 (2021)",
    "year": 2021,
    "status": "published",
    "selected": true,
    "selectedOrder": 6,
    "doi": "10.1073/pnas.2100145118"
  },
  {
    "title": "Theory of polymer diffusion in polymer–nanoparticle mixtures: effect of nanoparticle concentration and polymer length",
    "authors": "B K Zhang*, J Li, J-M Hu, L Liu*",
    "journal": "Soft Matter 17, 4632 (2021)",
    "year": 2021,
    "status": "published"
  },
  {
    "title": "Microscopic theory for elastic modulus of colloidal polymers: effect of bond length",
    "authors": "B K Zhang*",
    "journal": "Acta Physica Sinica 70, 12, 126401 (2021)",
    "year": 2021,
    "status": "published"
  },
  {
    "title": "Glassy dynamics of model colloidal polymers: Effect of controlled chain stiffness",
    "authors": "J Li, B K Zhang*, Y-S Li*",
    "journal": "Chin. Phys. B 30, 3, 036104 (2021)",
    "year": 2021,
    "status": "published"
  },
  {
    "title": "Extracting multi-way chromatin contacts from Hi-C data",
    "authors": "L Liu*, B K Zhang, C Hyeon*",
    "journal": "PLoS Comput. Biol. 17(12), e1009669 (2021)",
    "year": 2021,
    "status": "published",
    "doi": "10.1371/journal.pcbi.1009669"
  },
  {
    "title": "Effect of chain length on structure and dynamics in a melt of semiflexible rings",
    "authors": "J Li*, B K Zhang*",
    "journal": "EPL 130, 56001 (2020)",
    "year": 2020,
    "status": "published"
  },
  {
    "title": "Metabasin dynamics of supercooled polymer melt",
    "authors": "J Li*, B K Zhang",
    "journal": "Chin. Phys. B 28, 12, 126101 (2019)",
    "year": 2019,
    "status": "published"
  },
  {
    "title": "Unique role of bond length in the glassy dynamics of colloidal polymers",
    "authors": "B K Zhang, H-S Li, J Li, K Chen*, W-D Tian*, Y-Q Ma*",
    "journal": "Soft Matter 12, 8104 (2016)",
    "year": 2016,
    "status": "published"
  },
  {
    "title": "Transport coefficients and mechanical response in hard-disk colloidal suspensions",
    "authors": "B K Zhang*, J Li, K Chen, W-D Tian, Y-Q Ma",
    "journal": "Chin. Phys. B 25, 116101 (2016)",
    "year": 2016,
    "status": "published"
  },
  {
    "title": "A new self-consistent field model of polymer/nanoparticle mixture",
    "authors": "K Chen*, H-S Li, B K Zhang, J Li, W-D Tian*",
    "journal": "Scientific Reports 6, 20355 (2016)",
    "year": 2016,
    "status": "published"
  },
  {
    "title": "Glassy dynamics of model colloidal polymers: the effect of “monomer” size",
    "authors": "J Li, B K Zhang, H-S Li, K Chen*, W-D Tian*, P-Q Tong*",
    "journal": "J. Chem. Phys. 144, 204509 (2016)",
    "year": 2016,
    "status": "published"
  },
  {
    "title": "Brush in the bath of active particles: anomalous stretching of chains and distribution of particles",
    "authors": "H-S Li, B K Zhang, J Li, W-D Tian*, K Chen",
    "journal": "J. Chem. Phys. 143, 224903 (2015)",
    "year": 2015,
    "status": "published"
  },
  {
    "title": "Theory of activated dynamics and glass transition of hard colloids in two dimensions",
    "authors": "B K Zhang, H-S Li, W-D Tian, K Chen*, Y-Q Ma*",
    "journal": "J. Chem. Phys. 140, 094506 (2014)",
    "year": 2014,
    "status": "published"
  },
  {
    "title": "保守力与复变函数：奇点、单值性与环路积分的教学探讨",
    "journal": "大学物理",
    "year": null,
    "status": "accepted",
    "teaching": true
  },
  {
    "title": "利用柯西定理分析有限深势阱的共振散射与时间延迟",
    "journal": "大学物理",
    "year": null,
    "status": "accepted",
    "teaching": true
  },
  {
    "title": "从物质波理论的发展谈量子力学教学中的理解深化",
    "journal": "物理通报",
    "year": 2026,
    "status": "published",
    "teaching": true
  }
];
