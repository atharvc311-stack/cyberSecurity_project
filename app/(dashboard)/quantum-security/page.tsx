"use client"

import { useState } from "react"
import { 
  Atom, 
  Shield, 
  Zap, 
  Lock, 
  Unlock, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Binary,
  Cpu,
  Network,
  Key,
  RefreshCw,
  Play,
  BarChart3,
  Clock,
  TrendingUp
} from "lucide-react"

// Quantum-resistant algorithms data
const quantumAlgorithms = [
  {
    name: "CRYSTALS-Kyber",
    type: "Key Encapsulation",
    security: "Post-Quantum Secure",
    keySize: "1632 bytes",
    status: "NIST Standardized",
    description: "Lattice-based key encapsulation mechanism resistant to quantum attacks",
    quantumResistant: true
  },
  {
    name: "CRYSTALS-Dilithium",
    type: "Digital Signature",
    security: "Post-Quantum Secure",
    keySize: "2528 bytes",
    status: "NIST Standardized",
    description: "Lattice-based digital signature scheme for post-quantum security",
    quantumResistant: true
  },
  {
    name: "SPHINCS+",
    type: "Digital Signature",
    security: "Post-Quantum Secure",
    keySize: "64 bytes",
    status: "NIST Standardized",
    description: "Hash-based signature scheme with minimal assumptions",
    quantumResistant: true
  },
  {
    name: "RSA-2048",
    type: "Encryption",
    security: "Classical Only",
    keySize: "256 bytes",
    status: "Vulnerable to Quantum",
    description: "Traditional public-key cryptosystem vulnerable to Shor's algorithm",
    quantumResistant: false
  },
  {
    name: "AES-256",
    type: "Symmetric Encryption",
    security: "Quantum Resistant",
    keySize: "32 bytes",
    status: "Secure with larger keys",
    description: "Symmetric encryption requiring doubled key size against Grover's algorithm",
    quantumResistant: true
  },
  {
    name: "ECDSA",
    type: "Digital Signature",
    security: "Classical Only",
    keySize: "64 bytes",
    status: "Vulnerable to Quantum",
    description: "Elliptic curve signatures broken by quantum computers",
    quantumResistant: false
  }
]

// Quantum attack simulations
const quantumAttacks = [
  {
    name: "Shor's Algorithm",
    target: "RSA, ECC, DH",
    threat: "Critical",
    description: "Factors large integers and computes discrete logarithms in polynomial time",
    timeClassical: "10^15 years",
    timeQuantum: "~8 hours",
    qubitsRequired: "4000+"
  },
  {
    name: "Grover's Algorithm",
    target: "AES, SHA-256",
    threat: "Moderate",
    description: "Provides quadratic speedup for unstructured search problems",
    timeClassical: "2^128 operations",
    timeQuantum: "2^64 operations",
    qubitsRequired: "2000+"
  },
  {
    name: "BHT Algorithm",
    target: "Hash Functions",
    threat: "Moderate",
    description: "Finds collisions in hash functions faster than classical methods",
    timeClassical: "2^80 operations",
    timeQuantum: "2^60 operations",
    qubitsRequired: "1000+"
  }
]

export default function QuantumSecurityPage() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string | null>(null)
  const [encryptionDemo, setEncryptionDemo] = useState({
    running: false,
    classical: { status: "idle", progress: 0, result: "" },
    quantum: { status: "idle", progress: 0, result: "" }
  })
  const [keyExchange, setKeyExchange] = useState({
    running: false,
    step: 0,
    aliceKey: "",
    bobKey: "",
    sharedSecret: ""
  })
  const [securityAssessment, setSecurityAssessment] = useState<{
    running: boolean
    results: Array<{ algorithm: string; status: string; recommendation: string }>
  }>({
    running: false,
    results: []
  })

  // Simulate encryption comparison
  const runEncryptionDemo = () => {
    setEncryptionDemo({
      running: true,
      classical: { status: "running", progress: 0, result: "" },
      quantum: { status: "running", progress: 0, result: "" }
    })

    // Simulate classical encryption (fast)
    let classicalProgress = 0
    const classicalInterval = setInterval(() => {
      classicalProgress += 10
      setEncryptionDemo(prev => ({
        ...prev,
        classical: { 
          ...prev.classical, 
          progress: classicalProgress,
          status: classicalProgress >= 100 ? "complete" : "running",
          result: classicalProgress >= 100 ? "Encrypted with RSA-2048" : ""
        }
      }))
      if (classicalProgress >= 100) clearInterval(classicalInterval)
    }, 100)

    // Simulate post-quantum encryption (slightly slower due to larger keys)
    let quantumProgress = 0
    const quantumInterval = setInterval(() => {
      quantumProgress += 8
      setEncryptionDemo(prev => ({
        ...prev,
        quantum: { 
          ...prev.quantum, 
          progress: Math.min(quantumProgress, 100),
          status: quantumProgress >= 100 ? "complete" : "running",
          result: quantumProgress >= 100 ? "Encrypted with CRYSTALS-Kyber" : ""
        }
      }))
      if (quantumProgress >= 100) {
        clearInterval(quantumInterval)
        setTimeout(() => {
          setEncryptionDemo(prev => ({ ...prev, running: false }))
        }, 500)
      }
    }, 120)
  }

  // Simulate quantum key exchange
  const runKeyExchange = () => {
    setKeyExchange({ running: true, step: 0, aliceKey: "", bobKey: "", sharedSecret: "" })

    const steps = [
      { step: 1, aliceKey: "A1B2C3D4E5F6...", bobKey: "", sharedSecret: "" },
      { step: 2, aliceKey: "A1B2C3D4E5F6...", bobKey: "F6E5D4C3B2A1...", sharedSecret: "" },
      { step: 3, aliceKey: "A1B2C3D4E5F6...", bobKey: "F6E5D4C3B2A1...", sharedSecret: "7X8Y9Z..." },
      { step: 4, aliceKey: "A1B2C3D4E5F6...", bobKey: "F6E5D4C3B2A1...", sharedSecret: "7X8Y9Z0W1V2U3T4S5R6Q" }
    ]

    steps.forEach((data, index) => {
      setTimeout(() => {
        setKeyExchange({ running: index < 3, ...data })
      }, (index + 1) * 1000)
    })
  }

  // Run security assessment
  const runSecurityAssessment = () => {
    setSecurityAssessment({ running: true, results: [] })

    const assessments = [
      { algorithm: "RSA-2048", status: "vulnerable", recommendation: "Migrate to CRYSTALS-Kyber" },
      { algorithm: "ECDSA P-256", status: "vulnerable", recommendation: "Migrate to CRYSTALS-Dilithium" },
      { algorithm: "AES-128", status: "weak", recommendation: "Upgrade to AES-256" },
      { algorithm: "SHA-256", status: "secure", recommendation: "No action required" },
      { algorithm: "TLS 1.3", status: "partial", recommendation: "Enable hybrid key exchange" }
    ]

    assessments.forEach((assessment, index) => {
      setTimeout(() => {
        setSecurityAssessment(prev => ({
          running: index < assessments.length - 1,
          results: [...prev.results, assessment]
        }))
      }, (index + 1) * 800)
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground flex items-center gap-3">
          <div className="p-2 rounded-lg bg-quantum/20 border border-quantum/30">
            <Atom className="h-8 w-8 text-quantum" />
          </div>
          Quantum Security
        </h1>
        <p className="text-muted-foreground mt-2">
          Post-quantum cryptography tools and quantum threat simulation
        </p>
      </div>

      {/* Quantum Threat Overview */}
      <div className="cyber-card p-6">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-warning" />
          Quantum Computing Threat Timeline
        </h2>
        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-muted -translate-y-1/2"></div>
          <div className="relative flex justify-between">
            {[
              { year: "2024", label: "Current State", status: "active", desc: "NISQ Era - Limited qubits" },
              { year: "2027", label: "1000+ Qubits", status: "upcoming", desc: "Error correction advances" },
              { year: "2030", label: "Cryptographic Relevance", status: "future", desc: "Threat to RSA begins" },
              { year: "2035+", label: "Full Quantum", status: "future", desc: "RSA/ECC fully broken" }
            ].map((milestone, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className={`w-4 h-4 rounded-full border-2 z-10 ${
                  milestone.status === "active" 
                    ? "bg-success border-success" 
                    : milestone.status === "upcoming"
                    ? "bg-warning border-warning"
                    : "bg-muted border-muted-foreground"
                }`}></div>
                <div className="mt-3 text-center">
                  <p className={`font-bold ${
                    milestone.status === "active" ? "text-success" : "text-foreground"
                  }`}>{milestone.year}</p>
                  <p className="text-sm text-foreground">{milestone.label}</p>
                  <p className="text-xs text-muted-foreground mt-1 max-w-[120px]">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quantum-Resistant Algorithms */}
        <div className="cyber-card p-6">
          <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Post-Quantum Algorithms
          </h2>
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
            {quantumAlgorithms.map((algo, index) => (
              <div
                key={index}
                onClick={() => setSelectedAlgorithm(selectedAlgorithm === algo.name ? null : algo.name)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedAlgorithm === algo.name
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {algo.quantumResistant ? (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    ) : (
                      <XCircle className="h-5 w-5 text-danger" />
                    )}
                    <div>
                      <p className="font-medium text-foreground">{algo.name}</p>
                      <p className="text-xs text-muted-foreground">{algo.type}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    algo.quantumResistant 
                      ? "bg-success/20 text-success" 
                      : "bg-danger/20 text-danger"
                  }`}>
                    {algo.status}
                  </span>
                </div>
                {selectedAlgorithm === algo.name && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-sm text-muted-foreground">{algo.description}</p>
                    <div className="flex gap-4 mt-2">
                      <span className="text-xs text-foreground">
                        <Key className="h-3 w-3 inline mr-1" />
                        Key: {algo.keySize}
                      </span>
                      <span className="text-xs text-foreground">
                        <Shield className="h-3 w-3 inline mr-1" />
                        {algo.security}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quantum Attack Simulation */}
        <div className="cyber-card p-6">
          <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Zap className="h-5 w-5 text-warning" />
            Quantum Attack Vectors
          </h2>
          <div className="space-y-4">
            {quantumAttacks.map((attack, index) => (
              <div key={index} className="p-4 rounded-lg bg-card border border-border">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-foreground">{attack.name}</h3>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    attack.threat === "Critical" 
                      ? "bg-danger/20 text-danger" 
                      : "bg-warning/20 text-warning"
                  }`}>
                    {attack.threat} Threat
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{attack.description}</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded bg-muted/50">
                    <p className="text-xs text-muted-foreground">Classical Time</p>
                    <p className="text-sm font-mono text-foreground">{attack.timeClassical}</p>
                  </div>
                  <div className="p-2 rounded bg-danger/10">
                    <p className="text-xs text-muted-foreground">Quantum Time</p>
                    <p className="text-sm font-mono text-danger">{attack.timeQuantum}</p>
                  </div>
                  <div className="p-2 rounded bg-muted/50">
                    <p className="text-xs text-muted-foreground">Qubits Needed</p>
                    <p className="text-sm font-mono text-foreground">{attack.qubitsRequired}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  <Binary className="h-3 w-3 inline mr-1" />
                  Targets: {attack.target}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Demos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Encryption Comparison Demo */}
        <div className="cyber-card p-6">
          <h2 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            Encryption Comparison
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Compare classical vs post-quantum encryption performance
          </p>
          
          <div className="space-y-4 mb-4">
            <div className="p-3 rounded-lg bg-card border border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-foreground">Classical (RSA)</span>
                <span className={`text-xs ${
                  encryptionDemo.classical.status === "complete" ? "text-danger" : "text-muted-foreground"
                }`}>
                  {encryptionDemo.classical.status === "complete" ? "Quantum Vulnerable" : "Idle"}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-danger transition-all duration-100"
                  style={{ width: `${encryptionDemo.classical.progress}%` }}
                ></div>
              </div>
              {encryptionDemo.classical.result && (
                <p className="text-xs text-muted-foreground mt-2">{encryptionDemo.classical.result}</p>
              )}
            </div>
            
            <div className="p-3 rounded-lg bg-card border border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-foreground">Post-Quantum (Kyber)</span>
                <span className={`text-xs ${
                  encryptionDemo.quantum.status === "complete" ? "text-success" : "text-muted-foreground"
                }`}>
                  {encryptionDemo.quantum.status === "complete" ? "Quantum Safe" : "Idle"}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-success transition-all duration-100"
                  style={{ width: `${encryptionDemo.quantum.progress}%` }}
                ></div>
              </div>
              {encryptionDemo.quantum.result && (
                <p className="text-xs text-muted-foreground mt-2">{encryptionDemo.quantum.result}</p>
              )}
            </div>
          </div>
          
          <button
            onClick={runEncryptionDemo}
            disabled={encryptionDemo.running}
            className="cyber-button w-full"
          >
            {encryptionDemo.running ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Run Comparison
              </>
            )}
          </button>
        </div>

        {/* Quantum Key Exchange Demo */}
        <div className="cyber-card p-6">
          <h2 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Network className="h-5 w-5 text-quantum" />
            Quantum Key Exchange
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Simulate post-quantum key exchange protocol
          </p>
          
          <div className="space-y-3 mb-4">
            <div className={`p-3 rounded-lg border transition-all ${
              keyExchange.step >= 1 ? "border-primary bg-primary/10" : "border-border bg-card"
            }`}>
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  keyExchange.step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>1</div>
                <span className="text-sm text-foreground">Alice generates key pair</span>
              </div>
              {keyExchange.aliceKey && (
                <p className="text-xs font-mono text-primary mt-1 ml-8">{keyExchange.aliceKey}</p>
              )}
            </div>
            
            <div className={`p-3 rounded-lg border transition-all ${
              keyExchange.step >= 2 ? "border-quantum bg-quantum/10" : "border-border bg-card"
            }`}>
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  keyExchange.step >= 2 ? "bg-quantum text-white" : "bg-muted text-muted-foreground"
                }`}>2</div>
                <span className="text-sm text-foreground">Bob encapsulates secret</span>
              </div>
              {keyExchange.bobKey && (
                <p className="text-xs font-mono text-quantum mt-1 ml-8">{keyExchange.bobKey}</p>
              )}
            </div>
            
            <div className={`p-3 rounded-lg border transition-all ${
              keyExchange.step >= 3 ? "border-success bg-success/10" : "border-border bg-card"
            }`}>
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  keyExchange.step >= 3 ? "bg-success text-white" : "bg-muted text-muted-foreground"
                }`}>3</div>
                <span className="text-sm text-foreground">Shared secret established</span>
              </div>
              {keyExchange.sharedSecret && (
                <p className="text-xs font-mono text-success mt-1 ml-8">{keyExchange.sharedSecret}</p>
              )}
            </div>
          </div>
          
          <button
            onClick={runKeyExchange}
            disabled={keyExchange.running}
            className="cyber-button-secondary w-full"
          >
            {keyExchange.running ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Exchanging...
              </>
            ) : (
              <>
                <Key className="h-4 w-4" />
                Simulate Exchange
              </>
            )}
          </button>
        </div>

        {/* Security Assessment */}
        <div className="cyber-card p-6">
          <h2 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-accent" />
            Quantum Readiness
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Assess your cryptographic infrastructure
          </p>
          
          <div className="space-y-2 mb-4 min-h-[180px]">
            {securityAssessment.results.length === 0 ? (
              <div className="flex items-center justify-center h-[180px] text-muted-foreground text-sm">
                Click to start assessment
              </div>
            ) : (
              securityAssessment.results.map((result, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded bg-card border border-border">
                  <div className="flex items-center gap-2">
                    {result.status === "secure" ? (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    ) : result.status === "vulnerable" ? (
                      <XCircle className="h-4 w-4 text-danger" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-warning" />
                    )}
                    <span className="text-sm text-foreground">{result.algorithm}</span>
                  </div>
                  <span className={`text-xs ${
                    result.status === "secure" ? "text-success" :
                    result.status === "vulnerable" ? "text-danger" : "text-warning"
                  }`}>
                    {result.status}
                  </span>
                </div>
              ))
            )}
          </div>
          
          <button
            onClick={runSecurityAssessment}
            disabled={securityAssessment.running}
            className="cyber-button-outline w-full"
          >
            {securityAssessment.running ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Assessing...
              </>
            ) : (
              <>
                <Cpu className="h-4 w-4" />
                Run Assessment
              </>
            )}
          </button>
        </div>
      </div>

      {/* Migration Roadmap */}
      <div className="cyber-card p-6">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-success" />
          Post-Quantum Migration Roadmap
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              phase: "Phase 1",
              title: "Inventory",
              tasks: ["Identify all cryptographic assets", "Document key sizes and algorithms", "Map data flows"],
              status: "Start Now"
            },
            {
              phase: "Phase 2",
              title: "Assessment",
              tasks: ["Evaluate quantum risk levels", "Prioritize critical systems", "Test PQC libraries"],
              status: "2024-2025"
            },
            {
              phase: "Phase 3",
              title: "Hybrid Deployment",
              tasks: ["Deploy hybrid classical/PQC", "Enable crypto agility", "Monitor performance"],
              status: "2025-2027"
            },
            {
              phase: "Phase 4",
              title: "Full Migration",
              tasks: ["Complete PQC transition", "Deprecate vulnerable algorithms", "Continuous monitoring"],
              status: "2027-2030"
            }
          ].map((phase, index) => (
            <div key={index} className="p-4 rounded-lg bg-card border border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-primary">{phase.phase}</span>
                <span className="text-xs text-muted-foreground">{phase.status}</span>
              </div>
              <h3 className="font-medium text-foreground mb-3">{phase.title}</h3>
              <ul className="space-y-2">
                {phase.tasks.map((task, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="h-3 w-3 mt-1 text-primary flex-shrink-0" />
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Educational Section */}
      <div className="cyber-card p-6">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
          <Clock className="h-5 w-5 text-warning" />
          Why Act Now?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg bg-danger/10 border border-danger/30">
            <h3 className="font-medium text-danger mb-2">Harvest Now, Decrypt Later</h3>
            <p className="text-sm text-muted-foreground">
              Adversaries are already collecting encrypted data today, planning to decrypt it 
              once quantum computers become available. Sensitive data with long-term value is at risk.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-warning/10 border border-warning/30">
            <h3 className="font-medium text-warning mb-2">Migration Takes Time</h3>
            <p className="text-sm text-muted-foreground">
              Large-scale cryptographic migrations typically take 5-15 years. Starting now ensures 
              you&apos;re protected before quantum computers reach cryptographic relevance.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-success/10 border border-success/30">
            <h3 className="font-medium text-success mb-2">Standards Are Ready</h3>
            <p className="text-sm text-muted-foreground">
              NIST has finalized post-quantum cryptography standards. CRYSTALS-Kyber and 
              CRYSTALS-Dilithium are ready for production deployment today.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
