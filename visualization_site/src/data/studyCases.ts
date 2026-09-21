export type ParameterKey = 'A' | 'B' | 'C' | 'D'

export interface ParameterSet {
  A: string
  B: string
  C: string
  D: string
}

export interface DiagramAssets {
  diagramPair: string
  form: string
  stressContour: string
}

export interface MetricItem {
  label: string
  value: string
  unit?: string
}

export interface ResultTableRow {
  item: string
  value: string
  unit: string
  note: string
}

export interface ResultMetrics {
  summary: MetricItem[]
  table: ResultTableRow[]
}

export interface StudyCase {
  id: string
  sourceKey: string
  parameters: ParameterSet
  rationale: string
  diagrams: DiagramAssets
  metrics: ResultMetrics
}

export const studyCases: StudyCase[] = [
  {
    "id": "AS-001",
    "sourceKey": "A0_B30_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "30.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=30.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-30.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-30.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_30_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.166",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.525",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.454",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.875",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.166",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.525",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.454",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3756",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2409",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.0645",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1323.0736",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8748",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4379",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3294.292",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.5395",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-002",
    "sourceKey": "A0_B30_C2_D3",
    "parameters": {
      "A": "0.00",
      "B": "30.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=30.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-30.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-30.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_30_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.922",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.814",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.168",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.572",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.922",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.814",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.168",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4143",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.6129",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.8265",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "197.6387",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.5717",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5126",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3679.441",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.7658",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-003",
    "sourceKey": "A0_B30_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "30.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=30.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-30.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-30.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_30_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.275",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.464",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.384",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.39",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.275",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.464",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.384",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4187",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.35",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.5336",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "236.1308",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.3898",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.1317",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3665.461",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.8104",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-004",
    "sourceKey": "A0_B30_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "30.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=30.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-30.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-30.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_30_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.973",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.69",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.612",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.699",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.973",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.69",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.612",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.365",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4951",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "13.3797",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "643.8412",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.6991",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1916",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3017.701",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.8635",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-005",
    "sourceKey": "A0_B33_C2_D1",
    "parameters": {
      "A": "0.00",
      "B": "33.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=33.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-33.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-33.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_33_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.284",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.055",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.071",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.586",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.284",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.055",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.071",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3972",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.3928",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.0757",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "228.8712",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.5857",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6467",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3569.673",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "6.3554",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-006",
    "sourceKey": "A0_B33_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "33.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=33.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-33.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-33.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_33_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.273",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.531",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.75",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.799",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.273",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.531",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.75",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3688",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2231",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.8609",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1428.6073",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7994",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.458",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3003.131",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.2359",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-007",
    "sourceKey": "A0_B33_C2_D3",
    "parameters": {
      "A": "0.00",
      "B": "33.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=33.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-33.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-33.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_33_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.76",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.804",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.042",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.681",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.76",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.804",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.042",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4276",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.63",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "12.1276",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "195.5761",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.6811",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6626",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3355.927",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.4526",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-008",
    "sourceKey": "A0_B33_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "33.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=33.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-33.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-33.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_33_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.829",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.612",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.386",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.325",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.829",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.612",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.386",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4269",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.3258",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.3544",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "240.4414",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.3254",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.2712",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3346.229",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.5002",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-009",
    "sourceKey": "A0_B33_C3_D1",
    "parameters": {
      "A": "0.00",
      "B": "33.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=33.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-33.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-33.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_33_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.769",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.296",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.066",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "6.766",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.769",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.296",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.066",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3416",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.8218",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "18.3396",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "174.9833",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "6.766",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4023",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3160.529",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.1751",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-010",
    "sourceKey": "A0_B33_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "33.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=33.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-33.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-33.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_33_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.898",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.767",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.517",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.801",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.898",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.767",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.517",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3594",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4996",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "13.6884",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "638.0914",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.8006",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.339",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2756.212",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.5931",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-011",
    "sourceKey": "A0_B33_C3_D3",
    "parameters": {
      "A": "0.00",
      "B": "33.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=33.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-33.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-33.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_33_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.731",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.522",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.866",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.738",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.731",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.522",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.866",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3619",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3063",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.6289",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1040.6281",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.7381",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5987",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3004.079",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.3515",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-012",
    "sourceKey": "A0_B36_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "36.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=36.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-36.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-36.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_36_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.386",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.363",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.387",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.869",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.386",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.363",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.387",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3731",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2213",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.0681",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1440.7073",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8686",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5135",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2759.258",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.9821",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-013",
    "sourceKey": "A0_B36_C2_D3",
    "parameters": {
      "A": "0.00",
      "B": "36.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=36.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-36.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-36.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_36_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.804",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.807",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.223",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.41",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.804",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.807",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.223",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4243",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.485",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.4536",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "214.6608",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.4098",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6572",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3084.776",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.1859",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-014",
    "sourceKey": "A0_B36_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "36.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=36.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-36.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-36.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_36_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.972",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.518",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.624",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.015",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.972",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.518",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.624",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4292",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.1847",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.5534",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "269.0892",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.0152",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.3166",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3077.728",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.2356",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-015",
    "sourceKey": "A0_B36_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "36.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=36.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-36.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-36.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_36_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.928",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.731",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.465",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.85",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.928",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.731",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.465",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.36",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4869",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "13.8496",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "654.7438",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.8498",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4341",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2535.968",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.3657",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-016",
    "sourceKey": "A0_B36_C3_D3",
    "parameters": {
      "A": "0.00",
      "B": "36.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=36.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-36.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-36.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_36_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.456",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.585",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.928",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.697",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.456",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.585",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.928",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3604",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2857",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.5268",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1115.874",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6971",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6039",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2759.445",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.1321",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-017",
    "sourceKey": "A0_B39_C2_D1",
    "parameters": {
      "A": "0.00",
      "B": "39.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=39.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-39.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-39.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_39_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.195",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.258",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.468",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.793",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.195",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.258",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.468",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.393",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.9407",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.1297",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "338.8833",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.7929",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.1428",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3034.739",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.7581",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-018",
    "sourceKey": "A0_B39_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "39.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=39.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-39.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-39.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_39_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.082",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.314",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.265",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.884",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.082",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.314",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.265",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.369",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2182",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.1212",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1460.7114",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8838",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5726",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2551.873",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.7669",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-019",
    "sourceKey": "A0_B39_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "39.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=39.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-39.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-39.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_39_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.468",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.636",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.685",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.905",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.468",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.636",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.685",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4346",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.1347",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.2647",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "280.9411",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.9052",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4214",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2848.841",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.0072",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-020",
    "sourceKey": "A0_B39_C3_D1",
    "parameters": {
      "A": "0.00",
      "B": "39.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=39.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-39.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-39.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_39_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.729",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.906",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.671",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.367",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.729",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.906",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.671",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3395",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2288",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.6048",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1393.3917",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.3671",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5102",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2689.905",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.662",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-021",
    "sourceKey": "A0_B39_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "39.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=39.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-39.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-39.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_39_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.955",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.762",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.666",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.499",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.955",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.762",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.666",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3569",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4418",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "12.8351",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "721.4932",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.4991",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4123",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2347.855",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1719",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-022",
    "sourceKey": "A0_B39_C3_D3",
    "parameters": {
      "A": "0.00",
      "B": "39.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=39.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-39.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-39.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_39_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.304",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.657",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.842",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.713",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.304",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.657",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.842",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3593",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2887",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.5734",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1104.3651",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.7131",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7157",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2551.765",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.9414",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-023",
    "sourceKey": "A0_B42_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "42.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=42.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-42.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-42.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_42_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.589",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.387",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.653",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.788",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.589",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.387",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.653",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3639",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2004",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.854",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1590.4111",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.788",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5898",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2373.383",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.582",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-024",
    "sourceKey": "A0_B42_C2_D3",
    "parameters": {
      "A": "0.00",
      "B": "42.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=42.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-42.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-42.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_42_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.6",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.495",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.114",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.523",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.6",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.495",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.114",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4422",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1856",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.9865",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1717.7904",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.5227",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8115",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2655.088",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.7556",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-025",
    "sourceKey": "A0_B42_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "42.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=42.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-42.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-42.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_42_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.035",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.83",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "10.439",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.376",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.035",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.83",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "10.439",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4406",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1464",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.5822",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2176.8518",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3759",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5325",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2651.338",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.8083",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-026",
    "sourceKey": "A0_B42_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "42.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=42.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-42.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-42.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_42_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.949",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.816",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.697",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.334",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.949",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.816",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.697",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3499",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3834",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.3712",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "831.5637",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.3345",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2861",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2185.47",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0049",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-027",
    "sourceKey": "A0_B42_C3_D3",
    "parameters": {
      "A": "0.00",
      "B": "42.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=42.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-42.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-42.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_42_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.917",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.815",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.01",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.613",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.917",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.815",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.01",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3593",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2835",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2745",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1124.5126",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6127",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7764",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2373.155",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.774",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-028",
    "sourceKey": "A0_B45_C2_D1",
    "parameters": {
      "A": "0.00",
      "B": "45.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=45.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-45.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-45.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_45_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.374",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.304",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.972",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.544",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.374",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.304",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.972",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3958",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.8103",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.5023",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "393.431",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5438",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.181",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2638.71",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.315",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-029",
    "sourceKey": "A0_B45_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "45.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=45.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-45.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-45.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_45_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.071",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.295",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.333",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.84",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.071",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.295",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.333",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3691",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2009",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.0044",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1587.051",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8396",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7079",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2218.122",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.4214",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-030",
    "sourceKey": "A0_B45_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "45.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=45.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-45.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-45.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_45_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.705",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.956",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "10.943",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.307",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.705",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.956",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "10.943",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4483",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1359",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.3754",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2345.1445",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3067",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6508",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2479.238",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.6329",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-031",
    "sourceKey": "A0_B45_C3_D1",
    "parameters": {
      "A": "0.00",
      "B": "45.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=45.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-45.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-45.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_45_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.959",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.808",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.969",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.228",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.959",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.808",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.969",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3415",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2181",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.1914",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1461.6173",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.2278",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6408",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2340.401",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.2768",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-032",
    "sourceKey": "A0_B45_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "45.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=45.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-45.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-45.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_45_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.832",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.817",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.902",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.103",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.832",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.817",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.902",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.334",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4143",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.6859",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "769.4576",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.1033",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5135",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2043.937",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8596",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-033",
    "sourceKey": "A0_B45_C3_D3",
    "parameters": {
      "A": "0.00",
      "B": "45.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=45.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-45.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-45.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_45_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.901",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.865",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.992",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.597",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.901",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.865",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.992",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3615",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2861",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2228",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1114.2761",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5972",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8816",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2217.815",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.6259",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-034",
    "sourceKey": "A0_B48_C2_D1",
    "parameters": {
      "A": "0.00",
      "B": "48.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=48.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-48.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-48.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_48_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.472",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.121",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.087",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.404",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.472",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.121",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.087",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4063",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "1.2295",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.6801",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "259.2717",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4042",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0507",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2476.735",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "5.1336",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-035",
    "sourceKey": "A0_B48_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "48.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=48.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-48.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-48.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_48_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.271",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.251",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.193",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.85",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.271",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.251",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.193",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3637",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1983",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.0427",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1607.603",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8496",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8215",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2081.897",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2808",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-036",
    "sourceKey": "A0_B48_C2_D3",
    "parameters": {
      "A": "0.00",
      "B": "48.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=48.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-48.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-48.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_48_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.282",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.485",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.257",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.493",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.282",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.485",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.257",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4466",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1739",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.9026",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1832.6997",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.4927",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.868",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2330.105",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.4245",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-037",
    "sourceKey": "A0_B48_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "48.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=48.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-48.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-48.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_48_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.781",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.919",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "10.883",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.301",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.781",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.919",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "10.883",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4512",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1346",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.3577",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2367.6152",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3014",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7553",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2327.951",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.4772",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-038",
    "sourceKey": "A0_B48_C3_D1",
    "parameters": {
      "A": "0.00",
      "B": "48.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=48.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-48.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-48.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_48_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.377",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.97",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.21",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.549",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.377",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.97",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.21",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3905",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1394",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.1627",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2287.4287",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.5486",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.2953",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2197.469",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.118",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-039",
    "sourceKey": "A0_B48_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "48.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=48.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-48.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-48.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_48_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.839",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.812",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.878",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.083",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.839",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.812",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.878",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3303",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4336",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.6084",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "735.2347",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.0829",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.6697",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1919.365",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7318",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-040",
    "sourceKey": "A0_B48_C3_D3",
    "parameters": {
      "A": "0.00",
      "B": "48.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=48.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-48.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-48.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_48_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.61",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.881",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.896",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.625",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.61",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.881",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.896",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3631",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.295",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2968",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1080.4451",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6251",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9748",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2081.548",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.4939",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-041",
    "sourceKey": "A0_B51_C2_D1",
    "parameters": {
      "A": "0.00",
      "B": "51.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=51.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-51.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-51.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_51_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.197",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.25",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.856",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.544",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.197",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.25",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.856",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4026",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.8003",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.5059",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "398.3062",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5439",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.357",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2333.626",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.9732",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-042",
    "sourceKey": "A0_B51_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "51.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=51.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-51.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-51.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_51_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.975",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.248",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.431",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.782",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.975",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.248",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.431",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3567",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1861",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.8584",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1712.9435",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7824",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8684",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1961.426",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1567",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-043",
    "sourceKey": "A0_B51_C2_D3",
    "parameters": {
      "A": "0.00",
      "B": "51.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=51.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-51.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-51.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_51_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.302",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.301",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.09",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.644",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.302",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.301",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.09",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4479",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1967",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.3369",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1620.9116",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6439",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1617",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2195.663",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.2862",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-044",
    "sourceKey": "A0_B51_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "51.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=51.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-51.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-51.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_51_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.722",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.569",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "10.807",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.298",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.722",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.569",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "10.807",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.454",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1336",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.3446",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2386.3472",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.2976",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8619",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2193.989",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.3391",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-045",
    "sourceKey": "A0_B51_C3_D1",
    "parameters": {
      "A": "0.00",
      "B": "51.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=51.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-51.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-51.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_51_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.784",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.976",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.512",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.806",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.784",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.976",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.512",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3534",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2566",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.8917",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1242.2378",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.8056",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0099",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2070.801",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.9769",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-046",
    "sourceKey": "A0_B51_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "51.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=51.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-51.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-51.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_51_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.002",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.763",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.981",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.918",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.002",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.763",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.981",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.319",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4168",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.1357",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "764.8907",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.9176",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.7393",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1809.012",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6188",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-047",
    "sourceKey": "A0_B51_C3_D3",
    "parameters": {
      "A": "0.00",
      "B": "51.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=51.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-51.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-51.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_51_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.356",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.942",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.874",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.608",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.356",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.942",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.874",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3629",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2923",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2468",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1090.4194",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6077",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0901",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1960.966",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.3755",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-048",
    "sourceKey": "A0_B54_C2_D1",
    "parameters": {
      "A": "0.00",
      "B": "54.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=54.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-54.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-54.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_54_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.224",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.883",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "11.096",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.219",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.224",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.883",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "11.096",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.41",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1643",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.1193",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1940.022",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.2189",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3009",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2205.971",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.8299",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-049",
    "sourceKey": "A0_B54_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "54.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=54.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-54.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-54.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_54_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.804",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.231",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.445",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.768",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.804",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.231",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.445",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3502",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1805",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.8266",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1765.923",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7679",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9148",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1853.912",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.046",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-050",
    "sourceKey": "A0_B54_C2_D3",
    "parameters": {
      "A": "0.00",
      "B": "54.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=54.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-54.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-54.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_54_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.895",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.133",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.117",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.802",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.895",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.133",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.117",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4323",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.218",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.8107",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1462.092",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8021",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4135",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2075.749",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.1627",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-051",
    "sourceKey": "A0_B54_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "54.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=54.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-54.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-54.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_54_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.468",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.837",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "10.697",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.299",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.468",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.837",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "10.697",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4559",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.133",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.3471",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2396.4128",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.2989",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9557",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2074.411",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.2151",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-052",
    "sourceKey": "A0_B54_C3_D1",
    "parameters": {
      "A": "0.00",
      "B": "54.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=54.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-54.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-54.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_54_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.921",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.041",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.857",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.211",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.921",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.041",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.857",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3505",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2302",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.1181",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1385.0597",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.2106",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9476",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1957.889",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.8505",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-053",
    "sourceKey": "A0_B54_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "54.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=54.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-54.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-54.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_54_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.915",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.785",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.022",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.825",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.915",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.785",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.022",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3153",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4185",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.8584",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "761.6984",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.8254",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.8675",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1710.552",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.518",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-054",
    "sourceKey": "A0_B54_C3_D3",
    "parameters": {
      "A": "0.00",
      "B": "54.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=54.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-54.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-54.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_54_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.019",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.947",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.824",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.611",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.019",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.947",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.824",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3627",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2962",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2524",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1076.2563",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6107",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1868",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1853.531",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2689",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-055",
    "sourceKey": "A0_B57_C2_D1",
    "parameters": {
      "A": "0.00",
      "B": "57.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=57.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-57.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-57.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_57_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.331",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.913",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "11.552",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.18",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.331",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.913",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "11.552",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.411",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.154",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.0117",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2069.7231",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.1803",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2469",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2091.447",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.7023",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-056",
    "sourceKey": "A0_B57_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "57.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=57.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-57.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-57.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_57_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.409",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.152",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.174",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.812",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.409",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.152",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.174",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3516",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1831",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.957",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1740.6055",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8123",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0191",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1757.619",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9471",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-057",
    "sourceKey": "A0_B57_C2_D3",
    "parameters": {
      "A": "0.00",
      "B": "57.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=57.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-57.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-57.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_57_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.752",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.182",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.635",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.698",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.752",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.182",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.635",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4282",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2001",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.5176",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1593.3801",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6981",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3367",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1968.279",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.0512",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-058",
    "sourceKey": "A0_B57_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "57.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=57.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-57.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-57.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_57_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.993",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.473",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "10.084",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.351",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.993",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.473",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "10.084",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4563",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1402",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.4971",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2273.6975",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3509",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1076",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1967.225",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.1033",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-059",
    "sourceKey": "A0_B57_C3_D1",
    "parameters": {
      "A": "0.00",
      "B": "57.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=57.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-57.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-57.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_57_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.479",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.014",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.271",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.506",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.479",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.014",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.271",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3758",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1296",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.0598",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2460.0112",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.5065",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4696",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1856.684",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.737",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-060",
    "sourceKey": "A0_B57_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "57.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=57.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-57.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-57.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_57_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.081",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.859",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.987",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.815",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.081",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.859",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.987",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3162",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4258",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.8186",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "748.65",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.815",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.0353",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1622.195",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4277",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-061",
    "sourceKey": "A0_B60_C2_D1",
    "parameters": {
      "A": "0.00",
      "B": "60.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=60.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-60.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-60.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_60_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.247",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.809",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "10.192",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.276",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.247",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.809",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "10.192",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4151",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.178",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.2739",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1790.7633",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.2761",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.685",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1988.238",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.5874",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-062",
    "sourceKey": "A0_B60_C2_D2",
    "parameters": {
      "A": "0.00",
      "B": "60.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=60.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-60.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-60.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_60_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.112",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.188",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.892",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.868",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.112",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.188",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.892",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.347",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1854",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.128",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1719.655",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8679",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0811",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1670.789",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8579",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-063",
    "sourceKey": "A0_B60_C2_D3",
    "parameters": {
      "A": "0.00",
      "B": "60.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=60.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-60.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-60.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_60_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.913",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.034",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.546",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.899",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.913",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.034",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.546",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4069",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2274",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.12",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1401.9786",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8989",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.6381",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1871.296",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.9508",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-064",
    "sourceKey": "A0_B60_C2_D4",
    "parameters": {
      "A": "0.00",
      "B": "60.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=60.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-60.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A0.00_B-60.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_60_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.619",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.755",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.887",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.361",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.619",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.755",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.887",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4606",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1413",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.5234",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2256.1885",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3613",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2323",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1870.414",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.0025",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-065",
    "sourceKey": "A0_B60_C3_D1",
    "parameters": {
      "A": "0.00",
      "B": "60.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=60.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-60.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-60.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_60_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.457",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.138",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.275",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.82",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.457",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.138",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.275",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3526",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2914",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.902",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1093.9491",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.8202",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5492",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1765.195",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.6343",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-066",
    "sourceKey": "A0_B60_C3_D2",
    "parameters": {
      "A": "0.00",
      "B": "60.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=60.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-60.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A0.00_B-60.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_60_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.067",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.925",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.075",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.679",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.067",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.925",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.075",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3199",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4249",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.4022",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "750.2847",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.6785",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.1481",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1542.456",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3463",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-067",
    "sourceKey": "A0_B60_C3_D3",
    "parameters": {
      "A": "0.00",
      "B": "60.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=60.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-60.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A0.00_B-60.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_60_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.515",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.86",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.077",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.465",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.515",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.86",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.077",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3595",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2937",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.8157",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1085.2659",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.4648",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2989",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1670.414",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0843",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-068",
    "sourceKey": "A0_B60_C4_D1",
    "parameters": {
      "A": "0.00",
      "B": "60.00",
      "C": "4.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=0.00, B=60.00, C=4.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A0.00_B-60.00_C4.00_D1.00.png",
      "form": "study-assets/forms/A0.00_B-60.00_C4.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A0_00_B_60_00_C4_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.121",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.016",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.815",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.548",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.121",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.016",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.815",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3226",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1348",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.2322",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2364.3101",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.5476",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5467",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1654.27",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1583",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-069",
    "sourceKey": "A1_B30_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "30.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=30.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-30.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-30.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_30_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.121",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.616",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.114",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.577",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.121",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.616",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.114",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4351",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2303",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.1118",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1384.3038",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.5765",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5124",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3049.005",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.8621",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-070",
    "sourceKey": "A1_B30_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "30.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=30.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-30.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-30.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_30_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.342",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.204",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.815",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.457",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.342",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.204",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.815",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4152",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4038",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.6561",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "789.4634",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4568",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6739",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2680.333",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.4576",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-071",
    "sourceKey": "A1_B30_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "30.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=30.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-30.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-30.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_30_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.453",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.266",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.892",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.781",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.453",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.266",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.892",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4315",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2565",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.7084",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1243.0446",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7808",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5916",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3005.049",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.7826",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-072",
    "sourceKey": "A1_B30_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "30.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=30.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-30.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-30.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_30_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.785",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.039",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.134",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.726",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.785",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.039",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.134",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4415",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.253",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.5367",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1260.1763",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7263",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6613",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3020.493",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.7873",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-073",
    "sourceKey": "A1_B33_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "33.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=33.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-33.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-33.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_33_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.934",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.68",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.337",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.529",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.934",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.68",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.337",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4391",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2224",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.9705",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1433.3805",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.5286",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6152",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2779.565",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.5888",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-074",
    "sourceKey": "A1_B33_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "33.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=33.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-33.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-33.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_33_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.753",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.268",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.165",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.215",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.753",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.268",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.165",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4046",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3634",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.9728",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "877.2493",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.2145",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5344",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2447.01",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2196",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-075",
    "sourceKey": "A1_B33_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "33.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=33.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-33.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-33.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_33_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.496",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.308",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.9",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.75",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.496",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.308",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.9",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4451",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2594",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.5979",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1229.0441",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7498",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8134",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2741.585",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.5143",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-076",
    "sourceKey": "A1_B33_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "33.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=33.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-33.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-33.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_33_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.013",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.039",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.539",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.641",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.013",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.039",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.539",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.446",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2358",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.2924",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1351.9769",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6415",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7261",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2753.308",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.5171",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-077",
    "sourceKey": "A1_B36_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "36.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=36.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-36.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-36.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_36_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.257",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.426",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.346",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.495",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.257",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.426",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.346",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4536",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2218",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.8536",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1436.9956",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.4946",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.897",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2553.685",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.3599",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-078",
    "sourceKey": "A1_B36_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "36.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=36.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-36.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-36.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_36_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.906",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.167",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.969",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.283",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.906",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.167",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.969",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4179",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.384",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.1464",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "830.2272",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.2829",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.818",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2250.625",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0195",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-079",
    "sourceKey": "A1_B36_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "36.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=36.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-36.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-36.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_36_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.855",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.522",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.215",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.685",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.855",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.522",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.215",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4477",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2397",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.4194",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1329.6829",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6852",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8184",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2520.351",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2893",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-080",
    "sourceKey": "A1_B36_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "36.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=36.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-36.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-36.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_36_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.479",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.791",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.758",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.582",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.479",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.791",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.758",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4573",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2261",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.1115",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1409.8474",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.5823",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8987",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2529.352",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2907",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-081",
    "sourceKey": "A1_B39_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "39.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=39.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-39.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-39.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_39_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.98",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.217",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.838",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.445",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.98",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.217",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.838",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4416",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2027",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.7352",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1572.8862",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.4453",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2361.597",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1653",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-082",
    "sourceKey": "A1_B39_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "39.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=39.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-39.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-39.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_39_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.09",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.163",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.961",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.245",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.09",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.163",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.961",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4253",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3825",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.0247",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "833.421",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.2447",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9695",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2083.102",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8489",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-083",
    "sourceKey": "A1_B39_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "39.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=39.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-39.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-39.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_39_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.922",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.346",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.997",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.667",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.922",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.346",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.997",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4706",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2501",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.3324",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1274.5166",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6675",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2884",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2331.928",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0977",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-084",
    "sourceKey": "A1_B39_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "39.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=39.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-39.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-39.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_39_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.29",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.744",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.862",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.535",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.29",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.744",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.862",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.47",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2223",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.9594",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1434.1011",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.5351",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1588",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2338.913",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0984",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-085",
    "sourceKey": "A1_B42_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "42.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=42.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-42.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-42.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_42_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.079",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.093",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.761",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.427",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.079",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.093",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.761",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4544",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2046",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.6666",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1558.1404",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.4275",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9598",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2196.259",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.998",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-086",
    "sourceKey": "A1_B42_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "42.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=42.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-42.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-42.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_42_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.624",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.076",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.743",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.345",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.624",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.076",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.743",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4366",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.386",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.3152",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "825.9217",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.3455",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2201",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1938.535",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7018",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-087",
    "sourceKey": "A1_B42_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "42.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=42.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-42.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-42.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_42_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.656",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.224",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.198",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.613",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.656",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.224",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.198",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4771",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2411",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.1712",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1322.0923",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6135",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4241",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2169.542",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9327",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-088",
    "sourceKey": "A1_B42_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "42.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=42.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-42.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-42.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_42_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.052",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.66",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.181",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.494",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.052",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.66",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.181",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4633",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2102",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.8544",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1516.4572",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.4942",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0721",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2174.999",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9329",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-089",
    "sourceKey": "A1_B45_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "45.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=45.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-45.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-45.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_45_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.501",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.248",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.542",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.418",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.501",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.248",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.542",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.474",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2106",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.6114",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1513.3729",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.4177",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3437",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2052.467",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8526",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-090",
    "sourceKey": "A1_B45_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "45.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=45.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-45.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-45.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_45_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.222",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.071",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.038",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.028",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.222",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.071",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.038",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4424",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3992",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.3332",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "798.5288",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.0277",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5876",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1812.556",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5737",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-091",
    "sourceKey": "A1_B45_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "45.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=45.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-45.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-45.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_45_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.253",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.226",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.876",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.643",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.253",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.226",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.876",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4818",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.247",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.2504",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1290.6536",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6431",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.6484",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2028.154",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7893",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-092",
    "sourceKey": "A1_B45_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "45.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=45.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-45.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-45.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_45_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.244",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.691",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.941",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.471",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.244",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.691",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.941",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4875",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.219",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.7518",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1455.4066",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.4713",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.6263",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2032.437",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.789",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-093",
    "sourceKey": "A1_B48_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "48.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=48.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-48.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-48.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_48_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.231",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.971",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.143",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.414",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.231",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.971",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.143",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4925",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2229",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.5693",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1430.0183",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.414",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.9243",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1926.279",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.725",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-094",
    "sourceKey": "A1_B48_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "48.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=48.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-48.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-48.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_48_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.102",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.179",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.003",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.102",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.179",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4245",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3438",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.3325",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "927.127",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.0033",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.235",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1701.822",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4612",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-095",
    "sourceKey": "A1_B48_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "48.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=48.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-48.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-48.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_48_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.481",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.307",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.952",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.617",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.481",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.307",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.952",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4823",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2407",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.1754",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1324.2402",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6165",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.7359",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1903.973",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6633",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-096",
    "sourceKey": "A1_B48_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "48.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=48.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-48.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-48.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_48_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.763",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.533",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.037",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.427",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.763",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.533",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.037",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4952",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2151",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.6155",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1481.8181",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.4275",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.9104",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1907.321",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6628",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-097",
    "sourceKey": "A1_B51_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "51.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=51.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-51.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-51.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_51_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.504",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.932",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.218",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.4",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.504",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.932",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.218",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4949",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2164",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.5298",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1473.1057",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3996",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.955",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1814.585",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6121",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-098",
    "sourceKey": "A1_B51_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "51.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=51.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-51.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-51.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_51_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.561",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.071",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.7",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.156",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.561",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.071",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.7",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4435",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4364",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.6835",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "730.5075",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.1559",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.0949",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1603.727",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3617",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-099",
    "sourceKey": "A1_B51_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "51.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=51.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-51.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-51.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_51_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.083",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.179",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.415",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.669",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.083",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.179",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.415",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4923",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2606",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.304",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1223.2761",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6688",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.17",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1794.024",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5518",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-100",
    "sourceKey": "A1_B51_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "51.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=51.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-51.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-51.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_51_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.346",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.586",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.312",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.404",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.346",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.586",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.312",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4884",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2042",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.5632",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1560.9468",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.4044",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.743",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1796.64",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5512",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-101",
    "sourceKey": "A1_B54_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "54.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=54.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-54.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-54.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_54_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.268",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.226",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.158",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.393",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.268",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.226",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.158",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4979",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2152",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.5094",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1481.5122",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3934",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.0909",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1715.114",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5116",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-102",
    "sourceKey": "A1_B54_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "54.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=54.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-54.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-54.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_54_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.212",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.19",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.635",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.617",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.212",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.19",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.635",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4964",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.247",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.1574",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1290.3514",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6173",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.2308",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1695.991",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4525",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-103",
    "sourceKey": "A1_B54_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "54.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=54.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-54.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-54.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_54_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.61",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.668",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.742",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.355",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.61",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.668",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.742",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4747",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1868",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.4458",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1706.514",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3554",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.6193",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1698.045",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4519",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-104",
    "sourceKey": "A1_B57_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "57.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=57.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-57.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-57.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_57_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.262",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.247",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.244",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.372",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.262",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.247",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.244",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.5005",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.21",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.4464",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1517.8746",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3718",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.1896",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1625.914",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4216",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-105",
    "sourceKey": "A1_B57_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "57.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=57.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-57.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-57.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_57_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.635",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.115",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.963",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.946",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.635",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.115",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.963",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4303",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4293",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.0689",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "742.5104",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.9464",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.1491",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1437.754",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.1933",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-106",
    "sourceKey": "A1_B57_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "57.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=57.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-57.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-57.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_57_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.708",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.166",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.35",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.645",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.708",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.166",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.35",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4992",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2545",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.2299",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1252.65",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6446",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.4659",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1608.075",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3634",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-107",
    "sourceKey": "A1_B57_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "57.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=57.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-57.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-57.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_57_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.72",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.569",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.348",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.359",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.72",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.569",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.348",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.495",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1981",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.4252",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1609.5164",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.359",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.1327",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1609.66",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3628",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-108",
    "sourceKey": "A1_B60_C2_D1",
    "parameters": {
      "A": "1.00",
      "B": "60.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=60.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-60.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A1.00_B-60.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_60_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.53",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.353",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.325",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.37",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.53",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.353",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.325",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4928",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2039",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.4562",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1563.5813",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3704",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.0604",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1545.515",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3404",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-109",
    "sourceKey": "A1_B60_C2_D2",
    "parameters": {
      "A": "1.00",
      "B": "60.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=60.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-60.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A1.00_B-60.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_60_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.222",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.124",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.613",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.12",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.222",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.124",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.613",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4428",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.452",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.5591",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "705.2001",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.1198",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.529",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1366.938",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.1216",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-110",
    "sourceKey": "A1_B60_C2_D3",
    "parameters": {
      "A": "1.00",
      "B": "60.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=60.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-60.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A1.00_B-60.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_60_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.833",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.184",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.47",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.615",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.833",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.184",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.47",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4977",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2464",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.1504",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1293.9241",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6152",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.4982",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1528.765",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.2832",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-111",
    "sourceKey": "A1_B60_C2_D4",
    "parameters": {
      "A": "1.00",
      "B": "60.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=1.00, B=60.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A1.00_B-60.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A1.00_B-60.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A1_00_B_60_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.14",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.594",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "9.304",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.342",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.14",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.594",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "9.304",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.5024",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2012",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.3644",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1584.5283",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3424",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.3878",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1529.98",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.2825",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-112",
    "sourceKey": "A2_B30_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "30.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=30.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-30.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-30.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_30_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.012",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.889",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.266",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.995",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.012",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.889",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.266",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3404",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4065",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.3602",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "784.2408",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.9954",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.606",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3019.437",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.8205",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-113",
    "sourceKey": "A2_B30_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "30.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=30.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-30.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-30.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_30_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.22",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.186",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.717",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.489",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.22",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.186",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.717",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3389",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3507",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.8823",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "908.9205",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4887",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6975",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2996.914",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.7256",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-114",
    "sourceKey": "A2_B30_C3_D1",
    "parameters": {
      "A": "2.00",
      "B": "30.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=30.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-30.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-30.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_30_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.645",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.268",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.142",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.574",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.645",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.268",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.142",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2928",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2277",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2801",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1400.0616",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5742",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5144",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2988.62",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.6956",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-115",
    "sourceKey": "A2_B30_C3_D2",
    "parameters": {
      "A": "2.00",
      "B": "30.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=30.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-30.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-30.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_30_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.537",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.15",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.075",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.588",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.537",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.15",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.075",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3207",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3703",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.1521",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "860.8007",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5882",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.815",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2492.385",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8731",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-116",
    "sourceKey": "A2_B30_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "30.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=30.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-30.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-30.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_30_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.036",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.715",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.773",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.426",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.036",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.715",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.773",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3224",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3454",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.7156",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "922.8467",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4265",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7146",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2875.915",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.4101",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-117",
    "sourceKey": "A2_B33_C2_D1",
    "parameters": {
      "A": "2.00",
      "B": "33.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=33.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-33.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-33.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_33_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.557",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.898",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.161",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.593",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.557",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.898",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.161",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3451",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2558",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2566",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1246.395",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.593",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5142",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2881.872",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.8806",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-118",
    "sourceKey": "A2_B33_C2_D2",
    "parameters": {
      "A": "2.00",
      "B": "33.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=33.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-33.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-33.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_33_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.509",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.668",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.006",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.183",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.509",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.668",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.006",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2622",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3442",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.0405",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "926.2712",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.1835",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.834",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2621.103",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1674",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-119",
    "sourceKey": "A2_B33_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "33.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=33.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-33.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-33.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_33_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.503",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.931",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.977",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.33",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.503",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.931",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.977",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3585",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4371",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "12.3273",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "729.3331",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.3305",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7128",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2754.541",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.5496",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-120",
    "sourceKey": "A2_B33_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "33.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=33.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-33.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-33.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_33_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.056",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.235",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.592",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.578",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.056",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.235",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.592",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.343",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3382",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.162",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "942.6118",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.5783",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7569",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2729.826",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.4542",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-121",
    "sourceKey": "A2_B33_C3_D2",
    "parameters": {
      "A": "2.00",
      "B": "33.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=33.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-33.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-33.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_33_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.458",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.083",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.02",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.588",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.458",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.083",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.02",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3108",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3458",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.1863",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "921.9701",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5882",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8738",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2271.764",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6499",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-122",
    "sourceKey": "A2_B33_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "33.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=33.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-33.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-33.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_33_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.825",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.799",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.529",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.628",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.825",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.799",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.529",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3219",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3573",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.314",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "892.174",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.6278",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7841",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2618.63",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1487",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-123",
    "sourceKey": "A2_B36_C2_D1",
    "parameters": {
      "A": "2.00",
      "B": "36.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=36.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-36.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-36.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_36_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.774",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.901",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.739",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.78",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.774",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.901",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.739",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3447",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2727",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.8068",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1168.7745",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.78",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6276",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2646.895",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.6383",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-124",
    "sourceKey": "A2_B36_C2_D2",
    "parameters": {
      "A": "2.00",
      "B": "36.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=36.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-36.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-36.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_36_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.605",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.711",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.015",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.158",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.605",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.711",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.015",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.25",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3536",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.967",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "901.4413",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.1583",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8894",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2408.412",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.952",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-125",
    "sourceKey": "A2_B36_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "36.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=36.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-36.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-36.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_36_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.395",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.029",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.037",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.28",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.395",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.029",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.037",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3561",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4021",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "12.2107",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "792.7723",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.2798",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6106",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2532.139",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.3225",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-126",
    "sourceKey": "A2_B36_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "36.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=36.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-36.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-36.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_36_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.124",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.31",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.644",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.523",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.124",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.31",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.644",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3469",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3656",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.9638",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "872.0165",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.5232",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8104",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2506.493",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2275",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-127",
    "sourceKey": "A2_B36_C3_D2",
    "parameters": {
      "A": "2.00",
      "B": "36.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=36.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-36.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-36.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_36_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.341",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.05",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.914",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.621",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.341",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.05",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.914",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3112",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3508",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2809",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "908.6668",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6212",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9577",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2086.73",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.463",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-128",
    "sourceKey": "A2_B36_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "36.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=36.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-36.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-36.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_36_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.302",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.671",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.012",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.101",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.302",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.671",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.012",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.325",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3978",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.7034",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "801.3878",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.1006",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1078",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2403.41",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9302",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-129",
    "sourceKey": "A2_B39_C2_D1",
    "parameters": {
      "A": "2.00",
      "B": "39.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=39.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-39.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-39.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_39_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.075",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.924",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.62",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.828",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.075",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.924",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.62",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3438",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2545",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.9718",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1252.7592",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.8281",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6704",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2447.118",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.4326",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-130",
    "sourceKey": "A2_B39_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "39.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=39.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-39.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-39.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_39_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.298",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.99",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.998",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.241",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.298",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.99",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.998",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3623",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4019",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "12.0883",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "793.1263",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.2413",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8338",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2342.808",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1292",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-131",
    "sourceKey": "A2_B39_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "39.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=39.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-39.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-39.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_39_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.944",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.475",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.413",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.698",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.944",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.475",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.413",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3479",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.351",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.5071",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "908.1759",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.698",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9339",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2316.938",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0353",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-132",
    "sourceKey": "A2_B39_C3_D2",
    "parameters": {
      "A": "2.00",
      "B": "39.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=39.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-39.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-39.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_39_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.405",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.981",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.1",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.497",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.405",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.981",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.1",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2939",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3208",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.9533",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "993.7411",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.4974",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0491",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1929.513",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.304",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-133",
    "sourceKey": "A2_B39_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "39.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=39.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-39.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-39.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_39_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.127",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.624",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.214",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.831",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.127",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.624",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.214",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3228",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3862",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.8994",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "825.3948",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.8308",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1707",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2221.104",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7454",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-134",
    "sourceKey": "A2_B42_C2_D1",
    "parameters": {
      "A": "2.00",
      "B": "42.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=42.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-42.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-42.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_42_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.842",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.99",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.212",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.518",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.842",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.99",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.212",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3461",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2355",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.0491",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1353.7513",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5181",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6962",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2275.403",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2561",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-135",
    "sourceKey": "A2_B42_C2_D2",
    "parameters": {
      "A": "2.00",
      "B": "42.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=42.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-42.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-42.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_42_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.599",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.773",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.31",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.919",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.599",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.773",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.31",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2527",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3208",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.2708",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "993.7516",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.9186",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9904",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2071.84",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6115",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-136",
    "sourceKey": "A2_B42_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "42.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=42.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-42.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-42.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_42_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.114",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.927",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.2",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.901",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.114",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.927",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.2",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3688",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3903",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.0628",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "816.8167",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.9012",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0709",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2179.658",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9629",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-137",
    "sourceKey": "A2_B42_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "42.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=42.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-42.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-42.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_42_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.789",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.41",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.813",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.317",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.789",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.41",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.813",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3472",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3322",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.3724",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "959.6069",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.3171",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9668",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2153.965",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8701",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-138",
    "sourceKey": "A2_B42_C3_D1",
    "parameters": {
      "A": "2.00",
      "B": "42.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=42.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-42.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-42.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_42_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.046",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.794",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.973",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.185",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.046",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.794",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.973",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2929",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2068",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.1207",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1541.7908",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.1847",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.745",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2147.983",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8389",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-139",
    "sourceKey": "A2_B42_C3_D2",
    "parameters": {
      "A": "2.00",
      "B": "42.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=42.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-42.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-42.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_42_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.457",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.011",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.368",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.363",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.457",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.011",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.368",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2889",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3225",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.5504",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "988.4519",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.3634",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1342",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1794.188",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.1675",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-140",
    "sourceKey": "A2_B42_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "42.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=42.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-42.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-42.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_42_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.202",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.671",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.222",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.829",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.202",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.671",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.222",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.316",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3667",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.9218",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "869.2441",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.8295",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1244",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2064.537",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5867",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-141",
    "sourceKey": "A2_B45_C2_D2",
    "parameters": {
      "A": "2.00",
      "B": "45.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=45.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-45.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-45.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_45_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.606",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.868",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.71",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.672",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.606",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.868",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.71",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.253",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3177",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.5268",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1003.5416",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6721",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0471",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1936.402",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4746",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-142",
    "sourceKey": "A2_B45_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "45.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=45.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-45.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-45.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_45_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.963",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.961",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.201",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.87",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.963",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.961",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.201",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3632",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3845",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.979",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "829.0386",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.8698",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1457",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2037.603",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8183",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-143",
    "sourceKey": "A2_B45_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "45.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=45.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-45.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-45.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_45_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.889",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.442",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.002",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.192",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.889",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.442",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.002",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3362",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3102",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.0262",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1027.4994",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.192",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8629",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2012.355",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7267",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-144",
    "sourceKey": "A2_B45_C3_D1",
    "parameters": {
      "A": "2.00",
      "B": "45.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=45.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-45.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-45.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_45_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.015",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.752",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.625",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.96",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.015",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.752",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.625",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2927",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2429",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.4032",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1312.3263",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9598",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9519",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2006.783",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6955",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-145",
    "sourceKey": "A2_B45_C3_D2",
    "parameters": {
      "A": "2.00",
      "B": "45.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=45.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-45.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-45.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_45_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.366",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.92",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.511",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.297",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.366",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.92",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.511",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2826",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2829",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.3967",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1126.9532",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.2975",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1077",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1676.527",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.0488",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-146",
    "sourceKey": "A2_B48_C2_D1",
    "parameters": {
      "A": "2.00",
      "B": "48.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=48.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-48.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-48.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_48_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.252",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.995",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.452",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.381",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.252",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.995",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.452",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3527",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.23",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.6334",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1386.0665",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.3813",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8502",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1995.222",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9688",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-147",
    "sourceKey": "A2_B48_C2_D2",
    "parameters": {
      "A": "2.00",
      "B": "48.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=48.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-48.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-48.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_48_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.476",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.886",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.661",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.673",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.476",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.886",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.661",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2525",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2947",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.5523",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1081.6143",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6728",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1196",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1817.541",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3545",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-148",
    "sourceKey": "A2_B48_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "48.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=48.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-48.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-48.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_48_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.814",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.063",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.644",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.451",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.814",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.063",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.644",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3572",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3458",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.7536",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "921.788",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4507",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0269",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1912.817",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6912",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-149",
    "sourceKey": "A2_B48_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "48.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=48.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-48.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-48.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_48_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.258",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.405",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.92",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.212",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.258",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.405",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.92",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3362",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3268",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.0695",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "975.4377",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.2117",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0216",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1888.191",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.601",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-150",
    "sourceKey": "A2_B48_C3_D2",
    "parameters": {
      "A": "2.00",
      "B": "48.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=48.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-48.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-48.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_48_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.488",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.958",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.659",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.233",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.488",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.958",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.659",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.284",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2802",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.2024",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1137.5925",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.233",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1524",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1573.334",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "1.9446",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-151",
    "sourceKey": "A2_B48_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "48.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=48.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-48.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-48.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_48_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.237",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.572",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.509",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.485",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.237",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.572",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.509",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.305",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3829",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.8714",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "832.5404",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4845",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2873",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1809.347",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3283",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-152",
    "sourceKey": "A2_B51_C2_D1",
    "parameters": {
      "A": "2.00",
      "B": "51.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=51.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-51.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-51.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_51_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.185",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.014",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.427",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.373",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.185",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.014",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.427",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3693",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2158",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.6055",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1477.3209",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.3729",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9386",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1879.401",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8502",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-153",
    "sourceKey": "A2_B51_C2_D2",
    "parameters": {
      "A": "2.00",
      "B": "51.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=51.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-51.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-51.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_51_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.553",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.996",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.498",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.712",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.553",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.996",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.498",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.248",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2999",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.6707",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1062.9447",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.7121",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3225",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1712.333",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.2483",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-154",
    "sourceKey": "A2_B51_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "51.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=51.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-51.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-51.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_51_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.61",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.034",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.157",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.89",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.61",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.034",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.157",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3501",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3641",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.0737",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "875.5406",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.89",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1954",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1802.398",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.579",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-155",
    "sourceKey": "A2_B51_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "51.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=51.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-51.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-51.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_51_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.021",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.407",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.044",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.082",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.021",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.407",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.044",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3406",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3737",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.6246",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "853.0065",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.0818",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2138",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1778.555",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4901",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-156",
    "sourceKey": "A2_B51_C3_D2",
    "parameters": {
      "A": "2.00",
      "B": "51.00",
      "C": "3.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=51.00, C=3.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-51.00_C3.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-51.00_C3.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_51_00_C3_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.358",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.942",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.553",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.253",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.358",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.942",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.553",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2805",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2817",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.2656",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1131.547",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.2532",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2428",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1482.012",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "1.8525",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-157",
    "sourceKey": "A2_B51_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "51.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=51.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-51.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-51.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_51_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.376",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.606",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.568",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.416",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.376",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.606",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.568",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3019",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3694",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.6798",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "863.0579",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4159",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3164",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1704.007",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.2217",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-158",
    "sourceKey": "A2_B54_C2_D1",
    "parameters": {
      "A": "2.00",
      "B": "54.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=54.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-54.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-54.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_54_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.177",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.02",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.246",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.423",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.177",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.02",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.246",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3673",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2203",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.7562",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1447.3052",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.4234",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0532",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1776.245",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7447",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-159",
    "sourceKey": "A2_B54_C2_D2",
    "parameters": {
      "A": "2.00",
      "B": "54.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=54.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-54.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-54.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_54_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.521",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.001",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.445",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.729",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.521",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.001",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.445",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2504",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2993",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.7199",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1065.1169",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.729",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3838",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1618.608",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.1537",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-160",
    "sourceKey": "A2_B54_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "54.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=54.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-54.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-54.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_54_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.555",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.069",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.224",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.746",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.555",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.069",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.224",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3459",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.362",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.6438",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "880.6253",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.7461",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3851",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1703.913",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4789",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-161",
    "sourceKey": "A2_B54_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "54.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=54.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-54.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-54.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_54_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.656",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.355",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.597",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.376",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.656",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.355",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.597",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3376",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.345",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.5461",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "924.1204",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.3755",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3759",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1680.97",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3914",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-162",
    "sourceKey": "A2_B54_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "54.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=54.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-54.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-54.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_54_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.269",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.505",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.462",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.468",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.269",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.505",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.462",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2949",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3796",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.8357",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "839.8074",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4684",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4635",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1610.23",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.1269",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-163",
    "sourceKey": "A2_B57_C2_D1",
    "parameters": {
      "A": "2.00",
      "B": "57.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=57.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-57.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-57.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_57_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.866",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.995",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.003",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.504",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.866",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.995",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.003",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3487",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2303",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.0083",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1384.2528",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5038",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1643",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1683.858",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6504",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-164",
    "sourceKey": "A2_B57_C2_D2",
    "parameters": {
      "A": "2.00",
      "B": "57.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=57.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-57.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-57.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_57_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.4",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.013",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.55",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.648",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.4",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.013",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.55",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2469",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2953",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.4832",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1079.4558",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6484",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4609",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1534.588",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.0689",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-165",
    "sourceKey": "A2_B57_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "57.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=57.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-57.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-57.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_57_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.073",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.091",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.296",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.618",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.073",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.091",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.296",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3424",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3618",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.2604",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "881.0948",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.6183",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5418",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1615.625",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3892",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-166",
    "sourceKey": "A2_B57_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "57.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=57.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-57.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-57.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_57_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.747",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.292",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.442",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.497",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.747",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.292",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.442",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3309",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3762",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.8895",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "847.4296",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4969",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4666",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1593.335",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3028",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-167",
    "sourceKey": "A2_B57_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "57.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=57.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-57.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-57.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_57_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.314",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.588",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.595",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.334",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.314",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.588",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.595",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2875",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.371",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.4445",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "859.1404",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.334",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4922",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1526.215",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.042",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-168",
    "sourceKey": "A2_B60_C2_D1",
    "parameters": {
      "A": "2.00",
      "B": "60.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=60.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-60.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-60.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_60_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.844",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.05",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.238",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.377",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.844",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.05",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.238",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3413",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2328",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.6289",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1369.301",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.377",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2639",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1600.472",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5653",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-169",
    "sourceKey": "A2_B60_C2_D2",
    "parameters": {
      "A": "2.00",
      "B": "60.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=60.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-60.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A2.00_B-60.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_60_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.575",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.04",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.538",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.632",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.575",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.04",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.538",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2454",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2955",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.4358",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1078.6492",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6323",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5595",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1458.834",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "1.9925",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-170",
    "sourceKey": "A2_B60_C2_D3",
    "parameters": {
      "A": "2.00",
      "B": "60.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=60.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-60.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-60.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_60_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.21",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.15",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.568",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.362",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.21",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.15",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.568",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3411",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3681",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.4781",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "865.9583",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.3618",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.539",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1535.963",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3084",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-171",
    "sourceKey": "A2_B60_C2_D4",
    "parameters": {
      "A": "2.00",
      "B": "60.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=60.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-60.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A2.00_B-60.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_60_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.676",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.259",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.549",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.376",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.676",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.259",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.549",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.324",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3783",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.5267",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "842.6006",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.3756",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5369",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1514.373",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.223",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-172",
    "sourceKey": "A2_B60_C3_D1",
    "parameters": {
      "A": "2.00",
      "B": "60.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=60.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-60.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A2.00_B-60.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_60_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.885",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.512",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.091",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.405",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.885",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.512",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.091",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2782",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2807",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.73",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1135.5811",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.4053",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4017",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1509.857",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.1916",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-173",
    "sourceKey": "A2_B60_C3_D3",
    "parameters": {
      "A": "2.00",
      "B": "60.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=2.00, B=60.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A2.00_B-60.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A2.00_B-60.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A2_00_B_60_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-2.352",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.712",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.373",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.528",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-2.352",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.712",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.373",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.2919",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.401",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.9979",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "795.0353",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.5279",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5638",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1450.512",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "1.9656",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-174",
    "sourceKey": "A3_B30_C2_D1",
    "parameters": {
      "A": "3.00",
      "B": "30.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=30.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-30.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A3.00_B-30.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_30_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.561",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.852",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.695",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.527",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.561",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.852",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.695",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3833",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4309",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.8747",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "739.7273",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.5273",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7671",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2680.391",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.37",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-175",
    "sourceKey": "A3_B30_C2_D3",
    "parameters": {
      "A": "3.00",
      "B": "30.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=30.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-30.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A3.00_B-30.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_30_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.355",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.275",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.041",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.647",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.355",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.275",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.041",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4465",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3284",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2446",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "970.7231",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6465",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7592",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2915.385",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.526",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-176",
    "sourceKey": "A3_B30_C2_D4",
    "parameters": {
      "A": "3.00",
      "B": "30.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=30.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-30.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A3.00_B-30.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_30_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-3.47",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.824",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.299",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.797",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-3.47",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.824",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.299",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4393",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4214",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "10.6464",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "756.4522",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.7973",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1438",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2860.789",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.4391",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-177",
    "sourceKey": "A3_B33_C2_D1",
    "parameters": {
      "A": "3.00",
      "B": "33.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=33.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-33.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A3.00_B-33.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_33_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.385",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.92",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.613",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.555",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.385",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.92",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.613",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3882",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4186",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.9672",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "761.5178",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.5554",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8951",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2445.703",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1311",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-178",
    "sourceKey": "A3_B33_C2_D2",
    "parameters": {
      "A": "3.00",
      "B": "33.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=33.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-33.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A3.00_B-33.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_33_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.466",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.589",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.398",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.975",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.466",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.589",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.398",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.35",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.5946",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "14.1305",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "536.1144",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.9748",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5158",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2732.492",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2577",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-179",
    "sourceKey": "A3_B33_C2_D3",
    "parameters": {
      "A": "3.00",
      "B": "33.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=33.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-33.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A3.00_B-33.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_33_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.786",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.158",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.685",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.796",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.786",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.158",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.685",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4507",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3385",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.6844",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "941.7111",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.7963",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2653.608",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2602",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-180",
    "sourceKey": "A3_B36_C2_D2",
    "parameters": {
      "A": "3.00",
      "B": "36.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=36.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-36.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A3.00_B-36.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_36_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.661",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.597",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.462",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.735",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.661",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.597",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.462",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3582",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.6109",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "13.3783",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "521.8502",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.7346",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.8177",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2509.799",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0326",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-181",
    "sourceKey": "A3_B36_C2_D3",
    "parameters": {
      "A": "3.00",
      "B": "36.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=36.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-36.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A3.00_B-36.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_36_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.123",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.149",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.617",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.781",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.123",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.149",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.617",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4583",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3327",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.6375",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "958.3014",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.7814",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1059",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2434.833",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0383",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-182",
    "sourceKey": "A3_B36_C2_D4",
    "parameters": {
      "A": "3.00",
      "B": "36.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=36.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-36.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A3.00_B-36.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_36_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.556",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.645",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.935",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.075",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.556",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.645",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.935",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4278",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4266",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.4944",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "747.2127",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.0751",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5609",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2396.44",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9688",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-183",
    "sourceKey": "A3_B39_C2_D1",
    "parameters": {
      "A": "3.00",
      "B": "39.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=39.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-39.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A3.00_B-39.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_39_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.553",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.836",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.797",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.241",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.553",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.836",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.797",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3939",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4546",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.972",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "701.2839",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.2407",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4577",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2080.341",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7598",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-184",
    "sourceKey": "A3_B39_C2_D2",
    "parameters": {
      "A": "3.00",
      "B": "39.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=39.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-39.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A3.00_B-39.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_39_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-1.788",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.618",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.616",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.408",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-1.788",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.618",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.616",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3586",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.6209",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "12.3785",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "513.418",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.4081",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.999",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2320.585",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8413",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-185",
    "sourceKey": "A3_B39_C2_D3",
    "parameters": {
      "A": "3.00",
      "B": "39.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=39.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-39.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A3.00_B-39.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_39_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.016",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.122",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.505",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.809",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.016",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.122",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.505",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4632",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3302",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.7198",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "965.5432",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.8093",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2481",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2249.247",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8501",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-186",
    "sourceKey": "A3_B39_C2_D4",
    "parameters": {
      "A": "3.00",
      "B": "39.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=39.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-39.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A3.00_B-39.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_39_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.541",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.673",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.767",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.253",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.541",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.673",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.767",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4257",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4312",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "12.0301",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "739.347",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.2527",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.7019",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2216.029",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7862",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-187",
    "sourceKey": "A3_B42_C2_D1",
    "parameters": {
      "A": "3.00",
      "B": "42.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=42.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-42.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A3.00_B-42.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_42_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.793",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.908",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.133",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.005",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.793",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.908",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.133",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3843",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4266",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.294",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "747.23",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.0046",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3919",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1935.408",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6127",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-188",
    "sourceKey": "A3_B42_C2_D3",
    "parameters": {
      "A": "3.00",
      "B": "42.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=42.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-42.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A3.00_B-42.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_42_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.993",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.123",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.31",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.904",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.993",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.123",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.31",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4451",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3335",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.0215",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "955.7943",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.904",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3092",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2089.83",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6886",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-189",
    "sourceKey": "A3_B42_C2_D4",
    "parameters": {
      "A": "3.00",
      "B": "42.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=42.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-42.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A3.00_B-42.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_42_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.617",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.732",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.767",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.23",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.617",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.732",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.767",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4174",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.416",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "11.9836",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "766.2551",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.2296",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.7433",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2060.603",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.629",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-190",
    "sourceKey": "A3_B45_C2_D1",
    "parameters": {
      "A": "3.00",
      "B": "45.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=45.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-45.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A3.00_B-45.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_45_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.402",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.902",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.862",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.11",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.402",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.902",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.862",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3923",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4482",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.5841",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "711.2682",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.1101",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.7446",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1809.203",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4846",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-191",
    "sourceKey": "A3_B45_C2_D3",
    "parameters": {
      "A": "3.00",
      "B": "45.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=45.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-45.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A3.00_B-45.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_45_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.564",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.042",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.898",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.086",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.564",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.042",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.898",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4595",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3553",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.537",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "897.211",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.0861",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.7107",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1951.435",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5485",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-192",
    "sourceKey": "A3_B48_C2_D1",
    "parameters": {
      "A": "3.00",
      "B": "48.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=48.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-48.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A3.00_B-48.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_48_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.282",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.918",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.813",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.086",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.282",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.918",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.813",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3945",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4671",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.4905",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "682.5305",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.0862",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.0041",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1698.331",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3723",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-193",
    "sourceKey": "A3_B51_C2_D1",
    "parameters": {
      "A": "3.00",
      "B": "51.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=51.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-51.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A3.00_B-51.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_51_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.31",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.907",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.13",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.858",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.31",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.907",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.13",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3953",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.448",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.8181",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "711.5987",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.8583",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.035",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1600.174",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.2728",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-194",
    "sourceKey": "A3_B54_C2_D1",
    "parameters": {
      "A": "3.00",
      "B": "54.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=54.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-54.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A3.00_B-54.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_54_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.192",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.928",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.853",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.981",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.192",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.928",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.853",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4009",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4623",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.1702",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "689.5583",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.981",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.319",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1512.674",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.1842",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-195",
    "sourceKey": "A3_B57_C2_D1",
    "parameters": {
      "A": "3.00",
      "B": "57.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=3.00, B=57.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A3.00_B-57.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A3.00_B-57.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A3_00_B_57_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.111",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.942",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.833",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.963",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.111",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.942",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.833",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4001",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4695",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.1104",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "678.9935",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.9634",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "11.4645",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1434.193",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.1048",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-196",
    "sourceKey": "A4_B30_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "30.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=30.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-30.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-30.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_30_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.069",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.716",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.53",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.904",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.069",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.716",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.53",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3391",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3613",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.0991",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "882.3421",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.9038",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7111",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3482.874",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.9835",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-197",
    "sourceKey": "A4_B30_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "30.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=30.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-30.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-30.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_30_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.986",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.238",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.293",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.156",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.986",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.238",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.293",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3538",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2631",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.9173",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1211.6926",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.1563",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5686",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3805.024",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.4608",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-198",
    "sourceKey": "A4_B30_C3_D1",
    "parameters": {
      "A": "4.00",
      "B": "30.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=30.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-30.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-30.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_30_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-15.575",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.424",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.287",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.248",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-15.575",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.424",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.287",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3241",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2264",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.2622",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1407.962",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.2482",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.0509",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3065.301",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.45",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-199",
    "sourceKey": "A4_B33_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "33.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=33.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-33.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-33.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_33_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.01",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.734",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.56",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.866",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.01",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.734",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.56",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3404",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3469",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.9962",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "918.8304",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.8656",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7734",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3169.014",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.6671",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-200",
    "sourceKey": "A4_B33_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "33.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=33.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-33.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-33.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_33_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.34",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.303",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.352",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.868",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.34",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.303",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.352",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3466",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2506",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.0643",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1271.9642",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8683",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5685",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3463.022",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.1151",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-201",
    "sourceKey": "A4_B33_C3_D1",
    "parameters": {
      "A": "4.00",
      "B": "33.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=33.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-33.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-33.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_33_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-15.428",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.55",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.222",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.257",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-15.428",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.55",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.222",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3273",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2134",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.3001",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1493.5625",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.2575",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.0909",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2790.531",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.173",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-202",
    "sourceKey": "A4_B36_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "36.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=36.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-36.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-36.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_36_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.406",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.765",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.654",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.783",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.406",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.765",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.654",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3429",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3352",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.7565",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "950.9181",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.7834",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8716",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2907.09",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.4031",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-203",
    "sourceKey": "A4_B36_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "36.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=36.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-36.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-36.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_36_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.758",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.259",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.56",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.051",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.758",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.259",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.56",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3376",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2606",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.6174",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1223.1792",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0512",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6689",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3177.475",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.8265",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-204",
    "sourceKey": "A4_B36_C3_D1",
    "parameters": {
      "A": "4.00",
      "B": "36.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=36.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-36.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-36.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_36_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-16.042",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.621",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.73",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.09",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-16.042",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.621",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.73",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3271",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.206",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.8004",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1547.8195",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0901",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.1286",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2561.004",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9416",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-205",
    "sourceKey": "A4_B39_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "39.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=39.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-39.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-39.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_39_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.705",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.798",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.652",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.751",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.705",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.798",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.652",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.347",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3235",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.6648",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "985.4031",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.7506",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9943",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2685.158",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1795",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-206",
    "sourceKey": "A4_B39_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "39.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=39.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-39.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-39.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_39_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.088",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.344",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.255",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.123",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.088",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.344",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.255",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3355",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2535",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.8444",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1257.4489",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.123",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7478",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2935.441",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.5821",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-207",
    "sourceKey": "A4_B39_C3_D1",
    "parameters": {
      "A": "4.00",
      "B": "39.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=39.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-39.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-39.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_39_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-16.313",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.696",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.844",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.045",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-16.313",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.696",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.844",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.327",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1932",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.6775",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1649.8081",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0453",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.1718",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2366.393",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7456",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-208",
    "sourceKey": "A4_B42_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "42.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=42.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-42.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-42.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_42_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.358",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.246",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.963",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.21",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.358",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.246",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.963",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3169",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2536",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.1275",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1257.1454",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.2103",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7528",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2494.721",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9877",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-209",
    "sourceKey": "A4_B42_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "42.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=42.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-42.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-42.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_42_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.731",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.357",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.885",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.935",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.731",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.357",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.885",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3378",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2399",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.2864",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1328.7212",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9352",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7906",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2727.66",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.3723",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-210",
    "sourceKey": "A4_B45_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "45.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=45.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-45.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-45.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_45_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.946",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.286",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.244",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.11",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.946",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.286",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.244",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3147",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2278",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.8502",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1399.5892",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.1096",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7554",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2329.422",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8212",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-211",
    "sourceKey": "A4_B45_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "45.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=45.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-45.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-45.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_45_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.239",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.458",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.023",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.886",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.239",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.458",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.023",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3382",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2279",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.1486",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1398.4829",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8859",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8551",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2547.352",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1904",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-212",
    "sourceKey": "A4_B48_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "48.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=48.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-48.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-48.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_48_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.77",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.338",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.3",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.081",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.77",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.338",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.3",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3191",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.223",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.7638",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1429.2738",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.081",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8166",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2184.699",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6755",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-213",
    "sourceKey": "A4_B48_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "48.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=48.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-48.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-48.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_48_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.442",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.484",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.23",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.831",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.442",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.484",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.23",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3396",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2192",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.9889",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1454.1198",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8307",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.88",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2389.378",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.031",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-214",
    "sourceKey": "A4_B51_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "51.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=51.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-51.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-51.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_51_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.83",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.367",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.579",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.988",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.83",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.367",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.579",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3203",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2187",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.4842",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1457.8705",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9876",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8789",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2056.875",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5468",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-215",
    "sourceKey": "A4_B51_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "51.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=51.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-51.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-51.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_51_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.736",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.424",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.781",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.915",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.736",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.424",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.781",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3426",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2347",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.2268",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1358.5353",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9153",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0567",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2249.83",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8903",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-216",
    "sourceKey": "A4_B54_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "54.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=54.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-54.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-54.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_54_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.458",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.434",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.414",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.018",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.458",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.434",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.414",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.322",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2158",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.5763",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1476.9271",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0177",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9659",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1943.151",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4323",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-217",
    "sourceKey": "A4_B54_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "54.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=54.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-54.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-54.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_54_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.568",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.456",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.633",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.938",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.568",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.456",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.633",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.343",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.222",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.3075",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1436.1886",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9379",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1243",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2125.603",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7651",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-218",
    "sourceKey": "A4_B57_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "57.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=57.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-57.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-57.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_57_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.226",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.423",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.225",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.053",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.226",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.423",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.225",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.327",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2146",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.678",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1485.4176",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0525",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0847",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1841.314",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3298",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-219",
    "sourceKey": "A4_B57_C2_D3",
    "parameters": {
      "A": "4.00",
      "B": "57.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=57.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-57.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A4.00_B-57.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_57_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.145",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.433",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.327",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.145",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.433",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.327",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3469",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2212",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.4935",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1440.8977",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0003",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2543",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2014.374",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.653",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-220",
    "sourceKey": "A4_B60_C2_D1",
    "parameters": {
      "A": "4.00",
      "B": "60.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=4.00, B=60.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A4.00_B-60.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A4.00_B-60.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A4_00_B_60_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.876",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.45",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.749",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.9",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.876",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.45",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.749",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3333",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2099",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.2135",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1518.4944",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8997",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1303",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1749.555",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.2375",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-221",
    "sourceKey": "A5_B30_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "30.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=30.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-30.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-30.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_30_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-13.121",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.184",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.814",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.03",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-13.121",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.184",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.814",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3359",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2262",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.5879",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1409.5315",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0295",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.3569",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3462.492",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.3002",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-222",
    "sourceKey": "A5_B30_C2_D2",
    "parameters": {
      "A": "5.00",
      "B": "30.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=30.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-30.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A5.00_B-30.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_30_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.176",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.85",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.22",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.172",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.176",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.85",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.22",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3527",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.314",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.9452",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1015.1182",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.1719",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4385",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2918.836",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.3828",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-223",
    "sourceKey": "A5_B30_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "30.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=30.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-30.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-30.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_30_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.783",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.068",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.71",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.075",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.783",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.068",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.71",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3154",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2533",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.7187",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1258.7299",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0748",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.2868",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3132.817",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.8149",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-224",
    "sourceKey": "A5_B30_C3_D1",
    "parameters": {
      "A": "5.00",
      "B": "30.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=30.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-30.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-30.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_30_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-13.144",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.145",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.316",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.204",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-13.144",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.145",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.316",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3334",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2302",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.1158",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1384.822",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.2042",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.2268",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3100.764",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.6823",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-225",
    "sourceKey": "A5_B30_C3_D3",
    "parameters": {
      "A": "5.00",
      "B": "30.00",
      "C": "3.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=30.00, C=3.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-30.00_C3.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-30.00_C3.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_30_00_C3_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.409",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.585",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.52",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.556",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.409",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.585",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.52",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3381",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2367",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.1712",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1346.6277",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5562",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.0026",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2855.043",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2951",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-226",
    "sourceKey": "A5_B33_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "33.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=33.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-33.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-33.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_33_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-13.356",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.191",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.391",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.874",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-13.356",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.191",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.391",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3401",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2252",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.1133",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1415.7539",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8739",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4277",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3159.365",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.9888",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-227",
    "sourceKey": "A5_B33_C2_D2",
    "parameters": {
      "A": "5.00",
      "B": "33.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=33.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-33.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A5.00_B-33.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_33_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.82",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.932",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.643",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.885",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.82",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.932",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.643",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3441",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2892",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.1092",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1102.2371",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.885",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4641",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2658.262",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.12",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-228",
    "sourceKey": "A5_B33_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "33.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=33.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-33.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-33.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_33_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-9.579",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.086",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.302",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.183",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-9.579",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.086",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.302",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.318",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2593",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.0368",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1229.59",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.1826",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.3663",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2849.899",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.5247",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-229",
    "sourceKey": "A5_B36_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "36.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=36.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-36.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-36.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_36_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.98",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.208",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.04",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.944",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.98",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.208",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.04",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3375",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2121",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.3401",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1502.8623",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9436",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4784",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2904.834",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.7279",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-230",
    "sourceKey": "A5_B36_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "36.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=36.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-36.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-36.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_36_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.674",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.121",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.674",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.046",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.674",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.121",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.674",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3099",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.233",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.6574",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1367.9902",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0461",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4387",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2614.126",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2831",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-231",
    "sourceKey": "A5_B39_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "39.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=39.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-39.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-39.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_39_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.965",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.15",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.637",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.965",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.15",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.637",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3376",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.229",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.4936",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1392.1604",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9998",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.775",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2688.04",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.506",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-232",
    "sourceKey": "A5_B39_C2_D2",
    "parameters": {
      "A": "5.00",
      "B": "39.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=39.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-39.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A5.00_B-39.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_39_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.34",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.941",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.643",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.838",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.34",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.941",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.643",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3291",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2686",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.001",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1186.864",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.8376",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5914",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2255.009",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7135",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-233",
    "sourceKey": "A5_B39_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "39.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=39.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-39.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-39.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_39_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.898",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.214",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.777",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.321",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.898",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.214",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.777",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3277",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2466",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.4605",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1292.8083",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.3215",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5496",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2414.465",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0787",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-234",
    "sourceKey": "A5_B39_C3_D1",
    "parameters": {
      "A": "5.00",
      "B": "39.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=39.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-39.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-39.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_39_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-13.433",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.241",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.239",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.927",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-13.433",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.241",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.239",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.336",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1774",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.3268",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1796.9117",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9273",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.2429",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2401.769",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9771",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-235",
    "sourceKey": "A5_B42_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "42.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=42.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-42.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-42.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_42_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-13.423",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.255",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.75",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.745",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-13.423",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.255",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.75",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3288",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1972",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.7616",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1616.5176",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7449",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6584",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2501.187",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.3151",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-236",
    "sourceKey": "A5_B42_C2_D2",
    "parameters": {
      "A": "5.00",
      "B": "42.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=42.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-42.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A5.00_B-42.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_42_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.601",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.869",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.676",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.601",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.869",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3258",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2743",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.5095",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1162.0188",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6762",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7493",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2095.936",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5532",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-237",
    "sourceKey": "A5_B42_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "42.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=42.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-42.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-42.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_42_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.645",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.255",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.205",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.157",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.645",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.255",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.205",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3252",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2216",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.9882",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1438.319",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.1566",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5931",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2243.715",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9042",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-238",
    "sourceKey": "A5_B42_C2_D4",
    "parameters": {
      "A": "5.00",
      "B": "42.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=42.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-42.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A5.00_B-42.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_42_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-14.794",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.547",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.021",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.946",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-14.794",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.547",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.021",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3729",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1818",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.3432",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1753.2697",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9463",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5014",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2337.548",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.907",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-239",
    "sourceKey": "A5_B42_C3_D1",
    "parameters": {
      "A": "5.00",
      "B": "42.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=42.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-42.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-42.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_42_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.59",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.502",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.536",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.841",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.59",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.502",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.536",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3367",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1882",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.0528",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1694.2446",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8406",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.3616",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2233.594",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8076",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-240",
    "sourceKey": "A5_B45_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "45.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=45.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-45.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-45.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_45_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.326",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.257",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.437",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.778",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.326",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.257",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.437",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3246",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1896",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.8739",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1681.4104",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7781",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8344",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2338.471",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.149",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-241",
    "sourceKey": "A5_B45_C2_D2",
    "parameters": {
      "A": "5.00",
      "B": "45.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=45.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-45.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A5.00_B-45.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_45_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.743",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.977",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.021",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.593",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.743",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.977",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.021",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3143",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2424",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.3016",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1315.3713",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.5932",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7214",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1957.761",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4141",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-242",
    "sourceKey": "A5_B45_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "45.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=45.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-45.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-45.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_45_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.999",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.229",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.207",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.128",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.999",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.229",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.207",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3229",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2162",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.9108",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1474.3424",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.1285",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7154",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2095.7",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.753",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-243",
    "sourceKey": "A5_B45_C2_D4",
    "parameters": {
      "A": "5.00",
      "B": "45.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=45.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-45.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A5.00_B-45.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_45_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-15.666",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.67",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.848",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.586",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-15.666",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.67",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.848",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3755",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1678",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.2641",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1899.5757",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.5864",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4491",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2183.918",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7492",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-244",
    "sourceKey": "A5_B45_C3_D1",
    "parameters": {
      "A": "5.00",
      "B": "45.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=45.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-45.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-45.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_45_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.706",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.563",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.723",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.794",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.706",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.563",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.723",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.334",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1755",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.9262",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1816.3251",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7938",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.3694",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2087.274",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6602",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-245",
    "sourceKey": "A5_B48_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "48.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=48.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-48.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-48.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_48_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.304",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.251",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.69",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.723",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.304",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.251",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.69",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3312",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1812",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.7078",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1759.4958",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7227",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.846",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2195.555",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0033",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-246",
    "sourceKey": "A5_B48_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "48.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=48.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-48.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-48.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_48_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.132",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.296",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.577",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.021",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.132",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.296",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.577",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3461",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2039",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.5738",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1563.3032",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0208",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7233",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1966.154",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6208",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-247",
    "sourceKey": "A5_B48_C2_D4",
    "parameters": {
      "A": "5.00",
      "B": "48.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=48.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-48.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A5.00_B-48.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_48_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-14.736",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.841",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.532",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.632",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-14.736",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.841",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.532",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3746",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1688",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.4025",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1888.7023",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6322",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.4898",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2049.269",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6111",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-248",
    "sourceKey": "A5_B51_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "51.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=51.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-51.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-51.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_51_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.804",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.229",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.268",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.789",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.804",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.229",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.268",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3427",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1888",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.8905",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1688.3484",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7892",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0285",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2069.006",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8745",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-249",
    "sourceKey": "A5_B51_C2_D4",
    "parameters": {
      "A": "5.00",
      "B": "51.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=51.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-51.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A5.00_B-51.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_51_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.675",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.861",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.813",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.985",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.675",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.861",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.813",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3798",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1815",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.4531",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1756.0234",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9848",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5949",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1930.229",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.489",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-250",
    "sourceKey": "A5_B51_C3_D1",
    "parameters": {
      "A": "5.00",
      "B": "51.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=51.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-51.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-51.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_51_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.696",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.785",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.906",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.728",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.696",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.785",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.906",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3371",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1727",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.7273",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1845.6158",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7282",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.5368",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1845.298",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4165",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-251",
    "sourceKey": "A5_B54_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "54.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=54.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-54.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-54.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_54_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.335",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.326",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.499",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.744",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.335",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.326",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.499",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3252",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1775",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.7816",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1796.2872",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7438",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9414",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1956.125",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7596",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-252",
    "sourceKey": "A5_B54_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "54.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=54.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-54.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-54.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_54_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.414",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.389",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.04",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.864",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.414",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.389",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.04",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3295",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1928",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.1266",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1653.0398",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.8641",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8775",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1750.023",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.4004",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-253",
    "sourceKey": "A5_B54_C2_D4",
    "parameters": {
      "A": "5.00",
      "B": "54.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=54.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-54.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A5.00_B-54.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_54_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.328",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.983",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.742",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.982",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.328",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.983",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.742",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3817",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1814",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.443",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1756.993",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.982",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7137",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1824.236",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3804",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-254",
    "sourceKey": "A5_B54_C3_D1",
    "parameters": {
      "A": "5.00",
      "B": "54.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=54.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-54.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-54.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_54_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.609",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.869",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.948",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.704",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.609",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.869",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.948",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3389",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1696",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.6544",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1880.0352",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7038",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6349",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1744.07",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3146",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-255",
    "sourceKey": "A5_B57_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "57.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=57.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-57.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-57.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_57_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.185",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.346",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "8.113",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.624",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.185",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.346",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "8.113",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3314",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1665",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.4228",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1914.9785",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6238",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9335",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1854.908",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6568",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-256",
    "sourceKey": "A5_B57_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "57.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=57.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-57.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-57.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_57_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.628",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.475",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.405",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.004",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.628",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.475",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.405",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3382",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2055",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.5303",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1551.1998",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0044",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0638",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1658.836",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.3075",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-257",
    "sourceKey": "A5_B57_C2_D4",
    "parameters": {
      "A": "5.00",
      "B": "57.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=57.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-57.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A5.00_B-57.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_57_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.796",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.878",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.911",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.693",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.796",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.878",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.911",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3711",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1794",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.5787",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1777.1115",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6926",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8407",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1729.221",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.2831",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-258",
    "sourceKey": "A5_B57_C3_D1",
    "parameters": {
      "A": "5.00",
      "B": "57.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=57.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-57.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-57.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_57_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.254",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.015",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.6",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.741",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.254",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.015",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.6",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.348",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1887",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.7396",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1689.3601",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.7412",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8954",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1653.37",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.2233",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-259",
    "sourceKey": "A5_B60_C2_D1",
    "parameters": {
      "A": "5.00",
      "B": "60.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=60.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-60.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-60.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_60_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.508",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.365",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.639",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.699",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.508",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.365",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.639",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.341",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.169",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.6379",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1885.8167",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6988",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0611",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1763.525",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.564",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-260",
    "sourceKey": "A5_B60_C2_D3",
    "parameters": {
      "A": "5.00",
      "B": "60.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=60.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-60.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A5.00_B-60.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_60_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-5.47",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.567",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.726",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.911",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-5.47",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.567",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.726",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3338",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2051",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.2512",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1554.0522",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9107",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0927",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1576.76",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.224",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-261",
    "sourceKey": "A5_B60_C2_D4",
    "parameters": {
      "A": "5.00",
      "B": "60.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=60.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-60.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A5.00_B-60.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_60_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-13.431",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "2.212",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "10.243",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.35",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-13.431",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "2.212",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "10.243",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3553",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1583",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "3.5768",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "2013.3119",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.3498",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.73",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1643.706",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.1955",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-262",
    "sourceKey": "A5_B60_C3_D1",
    "parameters": {
      "A": "5.00",
      "B": "60.00",
      "C": "3.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=5.00, B=60.00, C=3.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A5.00_B-60.00_C3.00_D1.00.png",
      "form": "study-assets/forms/A5.00_B-60.00_C3.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A5_00_B_60_00_C3_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.062",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.973",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "7.921",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.659",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.062",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.973",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "7.921",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3457",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.1798",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "4.5027",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1773.3895",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.6593",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9931",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1571.548",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.141",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-263",
    "sourceKey": "A6_B30_C2_D2",
    "parameters": {
      "A": "6.00",
      "B": "30.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=30.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-30.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A6.00_B-30.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_30_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.733",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.756",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.318",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.066",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.733",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.756",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.318",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.418",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3771",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.4961",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "845.29",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.0661",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7136",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3017.351",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.4686",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-264",
    "sourceKey": "A6_B33_C2_D1",
    "parameters": {
      "A": "6.00",
      "B": "33.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=33.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-33.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A6.00_B-33.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_33_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-13.16",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.917",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.225",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.157",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-13.16",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.917",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.225",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.441",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2654",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.8308",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1201.3492",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.1573",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.8178",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2950.116",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.6022",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-265",
    "sourceKey": "A6_B33_C2_D3",
    "parameters": {
      "A": "6.00",
      "B": "33.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=33.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-33.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A6.00_B-33.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_33_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.109",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.001",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.771",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.697",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.109",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.001",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.771",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4131",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3344",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.4248",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "953.2398",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6969",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0597",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2726.587",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.3008",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-266",
    "sourceKey": "A6_B36_C2_D1",
    "parameters": {
      "A": "6.00",
      "B": "36.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=36.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-36.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A6.00_B-36.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_36_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.927",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.913",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.897",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.217",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.927",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.913",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.897",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4462",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.274",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.9986",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1163.3085",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.2172",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0756",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2711.94",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.3609",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-267",
    "sourceKey": "A6_B36_C2_D2",
    "parameters": {
      "A": "6.00",
      "B": "36.00",
      "C": "2.00",
      "D": "2.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=36.00, C=2.00, D=2.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-36.00_C2.00_D2.00.png",
      "form": "study-assets/forms/A6.00_B-36.00_C2.00_D2.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_36_00_C2_00_D2_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.76",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.678",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.966",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.223",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.76",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.678",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.966",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4147",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3665",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.9863",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "869.7539",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.2233",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.0009",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2520.895",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9683",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-268",
    "sourceKey": "A6_B36_C2_D3",
    "parameters": {
      "A": "6.00",
      "B": "36.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=36.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-36.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A6.00_B-36.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_36_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.875",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.084",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.61",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.746",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.875",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.084",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.61",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4092",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3267",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.5863",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "975.8963",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.7463",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1923",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2504.043",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.074",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-269",
    "sourceKey": "A6_B36_C2_D4",
    "parameters": {
      "A": "6.00",
      "B": "36.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=36.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-36.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A6.00_B-36.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_36_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.547",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.042",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.815",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.631",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.547",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.042",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.815",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4141",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.262",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2953",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1216.7953",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6306",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1475",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2612.105",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1315",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-270",
    "sourceKey": "A6_B39_C2_D1",
    "parameters": {
      "A": "6.00",
      "B": "39.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=39.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-39.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A6.00_B-39.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_39_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.631",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.92",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.319",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.068",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.631",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.92",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.319",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4565",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2468",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.5649",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1291.4725",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0685",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.1348",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2509.06",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.1555",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-271",
    "sourceKey": "A6_B42_C2_D1",
    "parameters": {
      "A": "6.00",
      "B": "42.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=42.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-42.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A6.00_B-42.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_42_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-12.546",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.908",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.387",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.007",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-12.546",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.908",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.387",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4672",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2395",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.3743",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1330.9385",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0067",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.3835",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2334.193",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.9786",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-272",
    "sourceKey": "A6_B42_C2_D3",
    "parameters": {
      "A": "6.00",
      "B": "42.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=42.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-42.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A6.00_B-42.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_42_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.938",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.083",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.319",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.817",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.938",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.083",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.319",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4253",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3346",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.7763",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "952.7489",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.8169",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.6128",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2152.045",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.7156",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-273",
    "sourceKey": "A6_B45_C2_D1",
    "parameters": {
      "A": "6.00",
      "B": "45.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=45.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-45.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A6.00_B-45.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_45_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.975",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.906",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.175",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.033",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.975",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.906",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.175",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4641",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2404",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.455",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1325.9979",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.0326",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.5795",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2181.934",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.8247",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-274",
    "sourceKey": "A6_B45_C2_D3",
    "parameters": {
      "A": "6.00",
      "B": "45.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=45.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-45.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A6.00_B-45.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_45_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.108",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.962",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.171",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.842",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.108",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.962",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.171",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4343",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3432",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.8351",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "928.8343",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.8422",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.9054",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2010.502",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5715",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-275",
    "sourceKey": "A6_B48_C2_D1",
    "parameters": {
      "A": "6.00",
      "B": "48.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=48.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-48.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A6.00_B-48.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_48_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.302",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.916",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.22",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.987",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.302",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.916",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.22",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4716",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2362",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.3134",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1349.5121",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.987",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.7831",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2048.188",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.6895",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-276",
    "sourceKey": "A6_B51_C2_D1",
    "parameters": {
      "A": "6.00",
      "B": "51.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=6.00, B=51.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A6.00_B-51.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A6.00_B-51.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A6_00_B_51_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-10.985",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.933",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "6.269",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "1.954",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-10.985",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.933",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "6.269",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.473",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2305",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "5.2162",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1383.0356",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "1.9535",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.9009",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "1929.778",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "2.5699",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-277",
    "sourceKey": "A7_B30_C2_D1",
    "parameters": {
      "A": "7.00",
      "B": "30.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=7.00, B=30.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A7.00_B-30.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A7.00_B-30.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A7_00_B_30_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-11.755",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.741",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.655",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.335",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-11.755",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.741",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.655",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3585",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.2838",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "6.4335",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "1123.3467",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.335",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.7932",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3070.608",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.6595",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-278",
    "sourceKey": "A9_B30_C2_D1",
    "parameters": {
      "A": "9.00",
      "B": "30.00",
      "C": "2.00",
      "D": "1.00"
    },
    "rationale": "Complete form-finding chain for A=9.00, B=30.00, C=2.00, D=1.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A9.00_B-30.00_C2.00_D1.00.png",
      "form": "study-assets/forms/A9.00_B-30.00_C2.00_D1.00.png",
      "stressContour": "study-assets/stress-contours/job_A9_00_B_30_00_C2_00_D1_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-6.362",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.711",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "4.014",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.251",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-6.362",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.711",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "4.014",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3967",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.514",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "8.9392",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "620.1587",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.2505",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.9307",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2503.314",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.0632",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-279",
    "sourceKey": "A9_B30_C2_D3",
    "parameters": {
      "A": "9.00",
      "B": "30.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=9.00, B=30.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A9.00_B-30.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A9.00_B-30.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A9_00_B_30_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-7.023",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "1.076",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "5.101",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "2.635",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-7.023",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "1.076",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "5.101",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3825",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.3602",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "7.2428",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "884.8909",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "2.6352",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "9.6453",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2658.492",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2168",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-280",
    "sourceKey": "A9_B30_C2_D4",
    "parameters": {
      "A": "9.00",
      "B": "30.00",
      "C": "2.00",
      "D": "4.00"
    },
    "rationale": "Complete form-finding chain for A=9.00, B=30.00, C=2.00, D=4.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A9.00_B-30.00_C2.00_D4.00.png",
      "form": "study-assets/forms/A9.00_B-30.00_C2.00_D4.00.png",
      "stressContour": "study-assets/stress-contours/job_A9_00_B_30_00_C2_00_D4_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-4.535",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.646",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "2.604",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "4.643",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-4.535",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.646",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "2.604",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.3991",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.5907",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "13.0796",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "539.6408",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "4.6429",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.4621",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "2730.547",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "3.2895",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  },
  {
    "id": "AS-281",
    "sourceKey": "A10_B30_C2_D3",
    "parameters": {
      "A": "10.00",
      "B": "30.00",
      "C": "2.00",
      "D": "3.00"
    },
    "rationale": "Complete form-finding chain for A=10.00, B=30.00, C=2.00, D=3.00. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.",
    "diagrams": {
      "diagramPair": "study-assets/diagram-pairs/A10.00_B-30.00_C2.00_D3.00.png",
      "form": "study-assets/forms/A10.00_B-30.00_C2.00_D3.00.png",
      "stressContour": "study-assets/stress-contours/job_A10_00_B_30_00_C2_00_D3_00.png"
    },
    "metrics": {
      "summary": [
        {
          "label": "Compression stress",
          "value": "-8.909",
          "unit": "MPa"
        },
        {
          "label": "Tensile stress",
          "value": "0.774",
          "unit": "MPa"
        },
        {
          "label": "Max displacement",
          "value": "3.663",
          "unit": "mm"
        },
        {
          "label": "SEI index",
          "value": "3.413",
          "unit": "-"
        }
      ],
      "table": [
        {
          "item": "Clean compression stress",
          "value": "-8.909",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Clean tensile stress",
          "value": "0.774",
          "unit": "MPa",
          "note": "Extracted from Abaqus result summary"
        },
        {
          "item": "Maximum displacement",
          "value": "3.663",
          "unit": "mm",
          "note": "Global displacement response"
        },
        {
          "item": "Phi compression",
          "value": "0.4371",
          "unit": "-",
          "note": "Compression performance indicator"
        },
        {
          "item": "Gamma ALLIE",
          "value": "0.4043",
          "unit": "-",
          "note": "Energy-based response indicator"
        },
        {
          "item": "Omega stiffness",
          "value": "9.4999",
          "unit": "-",
          "note": "Relative stiffness indicator"
        },
        {
          "item": "ALLIE",
          "value": "788.5121",
          "unit": "-",
          "note": "Internal energy value from simulation output"
        },
        {
          "item": "SEI J index",
          "value": "3.4126",
          "unit": "-",
          "note": "Composite structural evaluation index"
        },
        {
          "item": "Model volume",
          "value": "10.2402",
          "unit": "m3",
          "note": "Geometry value from model volume table"
        },
        {
          "item": "Model height",
          "value": "3507.064",
          "unit": "mm",
          "note": "Height value from model volume table"
        },
        {
          "item": "H2",
          "value": "4.0649",
          "unit": "-",
          "note": "Secondary height descriptor from source table"
        }
      ]
    }
  }
]
