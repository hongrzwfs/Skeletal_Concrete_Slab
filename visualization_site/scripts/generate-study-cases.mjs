import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'

const repoRoot = new URL('../..', import.meta.url).pathname
const sourceRoot = join(repoRoot, 'data_base', 'A-S')
const siteRoot = join(repoRoot, 'visualization_site')
const publicAssetRoot = join(siteRoot, 'public', 'study-assets')
const outputFile = join(siteRoot, 'src', 'data', 'studyCases.ts')

const sourceDirs = {
  diagramPair: 'A-S_pic_form-force',
  form: 'A-S_pic_model',
  stressContour: 'A-S_pic_Contour',
}

const publicDirs = {
  diagramPair: 'diagram-pairs',
  form: 'forms',
  stressContour: 'stress-contours',
}

function parseCsv(text) {
  const [headerLine, ...lines] = text.trim().split(/\r?\n/)
  const headers = headerLine.split(',')
  return lines.map((line) =>
    Object.fromEntries(line.split(',').map((value, index) => [headers[index], value])),
  )
}

function numberKey(value) {
  return Number.parseFloat(value).toFixed(2)
}

function caseKey(parameters) {
  return `A${Number(parameters.A)}_B${Number(parameters.B)}_C${Number(parameters.C)}_D${Number(parameters.D)}`
}

function parseDiagramFile(fileName) {
  const match = basename(fileName, '.png').match(/^A([\d.]+)_B-([\d.]+)_C([\d.]+)_D([\d.]+)$/)
  if (!match) return null
  const [, A, B, C, D] = match
  return {
    key: caseKey({ A, B, C, D }),
    parameters: { A: numberKey(A), B: numberKey(B), C: numberKey(C), D: numberKey(D) },
  }
}

function parseContourFile(fileName) {
  const match = basename(fileName, '.png').match(/^job_A(\d+)_00_B_(\d+)_00_C(\d+)_00_D(\d+)_00$/)
  if (!match) return null
  const [, A, B, C, D] = match
  return {
    key: caseKey({ A, B, C, D }),
    parameters: { A: numberKey(A), B: numberKey(B), C: numberKey(C), D: numberKey(D) },
  }
}

function parseResultFile(fileName) {
  const match = fileName.match(/^job_A(\d+)_00_B_(\d+)_00_C(\d+)_00_D(\d+)_00\.odb$/)
  if (!match) return null
  const [, A, B, C, D] = match
  return caseKey({ A, B, C, D })
}

function collectFiles(dirName, parser) {
  const dir = join(sourceRoot, dirName)
  const map = new Map()
  for (const fileName of readdirSync(dir).filter((file) => file.endsWith('.png'))) {
    const parsed = parser(fileName)
    if (!parsed) continue
    map.set(parsed.key, { fileName, parameters: parsed.parameters })
  }
  return map
}

function formatNumber(value, digits = 3) {
  const number = Number(value)
  if (!Number.isFinite(number)) return value
  return number.toFixed(digits).replace(/\.?0+$/, '')
}

function publicPath(kind, fileName) {
  return `study-assets/${publicDirs[kind]}/${fileName}`
}

function copyAsset(kind, fileName) {
  const source = join(sourceRoot, sourceDirs[kind], fileName)
  const targetDir = join(publicAssetRoot, publicDirs[kind])
  const target = join(targetDir, fileName)
  mkdirSync(targetDir, { recursive: true })
  if (!existsSync(target)) {
    copyFileSync(source, target)
  }
}

const diagramPairs = collectFiles(sourceDirs.diagramPair, parseDiagramFile)
const forms = collectFiles(sourceDirs.form, parseDiagramFile)
const contours = collectFiles(sourceDirs.stressContour, parseContourFile)

const results = new Map(
  parseCsv(readFileSync(join(sourceRoot, 'results_summary_SEI.csv'), 'utf8'))
    .map((row) => [parseResultFile(row.FileName), row])
    .filter(([key]) => key),
)

const volumes = new Map(
  parseCsv(readFileSync(join(sourceRoot, 'model_volume.csv'), 'utf8')).map((row) => [
    caseKey({ A: row.A, B: Math.abs(Number(row.B)), C: row.C, D: row.D }),
    row,
  ]),
)

const completeKeys = [...contours.keys()]
  .filter((key) => diagramPairs.has(key) && forms.has(key) && results.has(key) && volumes.has(key))
  .sort((left, right) => {
    const get = (key) => key.match(/\d+/g).map(Number)
    const a = get(left)
    const b = get(right)
    for (const [index, value] of a.entries()) {
      if (value !== b[index]) return value - b[index]
    }
    return 0
  })

const studyCases = completeKeys.map((key, index) => {
  const diagramPair = diagramPairs.get(key)
  const form = forms.get(key)
  const stressContour = contours.get(key)
  const result = results.get(key)
  const volume = volumes.get(key)

  copyAsset('diagramPair', diagramPair.fileName)
  copyAsset('form', form.fileName)
  copyAsset('stressContour', stressContour.fileName)

  const parameters = diagramPair.parameters
  const id = `AS-${String(index + 1).padStart(3, '0')}`

  return {
    id,
    sourceKey: key,
    parameters,
    rationale: `Complete form-finding chain for A=${parameters.A}, B=${parameters.B}, C=${parameters.C}, D=${parameters.D}. The same parameter set controls the reciprocal diagram pair, generated form, Abaqus stress contour, and numerical verification values.`,
    diagrams: {
      diagramPair: publicPath('diagramPair', diagramPair.fileName),
      form: publicPath('form', form.fileName),
      stressContour: publicPath('stressContour', stressContour.fileName),
    },
    metrics: {
      summary: [
        { label: 'Compression stress', value: formatNumber(result.Clean_Comp_MPa), unit: 'MPa' },
        { label: 'Tensile stress', value: formatNumber(result.Clean_Tens_MPa), unit: 'MPa' },
        { label: 'Max displacement', value: formatNumber(result.Max_Disp_mm), unit: 'mm' },
        { label: 'SEI index', value: formatNumber(result.SEI_J_Index), unit: '-' },
      ],
      table: [
        { item: 'Clean compression stress', value: formatNumber(result.Clean_Comp_MPa), unit: 'MPa', note: 'Extracted from Abaqus result summary' },
        { item: 'Clean tensile stress', value: formatNumber(result.Clean_Tens_MPa), unit: 'MPa', note: 'Extracted from Abaqus result summary' },
        { item: 'Maximum displacement', value: formatNumber(result.Max_Disp_mm), unit: 'mm', note: 'Global displacement response' },
        { item: 'Phi compression', value: formatNumber(result.Phi_Comp, 4), unit: '-', note: 'Compression performance indicator' },
        { item: 'Gamma ALLIE', value: formatNumber(result.Gamma_Allie, 4), unit: '-', note: 'Energy-based response indicator' },
        { item: 'Omega stiffness', value: formatNumber(result.Omega_Stiff, 4), unit: '-', note: 'Relative stiffness indicator' },
        { item: 'ALLIE', value: formatNumber(result.ALLIE, 4), unit: '-', note: 'Internal energy value from simulation output' },
        { item: 'SEI J index', value: formatNumber(result.SEI_J_Index, 4), unit: '-', note: 'Composite structural evaluation index' },
        { item: 'Model volume', value: formatNumber(volume.Volume, 4), unit: 'm3', note: 'Geometry value from model volume table' },
        { item: 'Model height', value: formatNumber(volume.Height, 3), unit: 'mm', note: 'Height value from model volume table' },
        { item: 'H2', value: formatNumber(volume.H2, 4), unit: '-', note: 'Secondary height descriptor from source table' },
      ],
    },
  }
})

const fileContent = `export type ParameterKey = 'A' | 'B' | 'C' | 'D'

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

export const studyCases: StudyCase[] = ${JSON.stringify(studyCases, null, 2)}
`

writeFileSync(outputFile, fileContent)
console.log(`Generated ${studyCases.length} complete study cases.`)
