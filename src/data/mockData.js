// Mock data for EntrancePath application

export const examTypes = [
    {
        id: 'jee',
        name: 'JEE',
        fullName: 'Joint Entrance Examination',
        subjects: ['physics', 'chemistry', 'mathematics'],
        examDate: '2026-05-20', // Default exam date
        priorityOrder: ['mathematics', 'physics', 'chemistry']
    },
    {
        id: 'neet',
        name: 'NEET',
        fullName: 'National Eligibility cum Entrance Test',
        subjects: ['physics', 'chemistry', 'biology'],
        examDate: '2026-05-05',
        priorityOrder: ['biology', 'chemistry', 'physics']
    },
    {
        id: 'aeee',
        name: 'AEEE',
        fullName: 'Amrita Engineering Entrance Examination',
        subjects: ['physics', 'chemistry', 'mathematics'],
        examDate: '2026-04-20',
        priorityOrder: ['mathematics', 'physics', 'chemistry']
    },
    {
        id: 'board',
        name: 'Board',
        fullName: 'Board Examinations',
        subjects: ['physics', 'chemistry', 'mathematics', 'biology'],
        examDate: '2026-03-01',
        priorityOrder: ['physics', 'chemistry', 'mathematics', 'biology']
    }
];

export const subjects = {
    physics: {
        id: 'physics',
        name: 'Physics',
        icon: '⚡',
        color: '#3B82F6',
        description: 'Master the fundamental laws of nature',
        weightage: 'HIGH',
        examTag: 'JEE/NEET',
        totalUnits: 2,
        units: [
            {
                id: 'ph-u1',
                name: 'Mechanics',
                name: 'Mechanics',
                icon: '⚙️',
                weightage: 35, // High
                difficulty: "Hard",
                topics: [
                    {
                        id: 'ph-1',
                        name: 'Units and Measurements',
                        description: 'Learn about physical quantities, SI units, and dimensional analysis',
                        duration: '45 mins',
                        estimatedTimeMins: 45,
                        difficulty: 'easy',
                        price: 'free', // Explicit for logic
                        weightage: 2,
                        prerequisites: [],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Units and Measurements

## Physical Quantities
Physical quantities are quantities that can be measured. They are expressed in terms of a numerical value and a unit.

### Fundamental Quantities
1. **Length** - meter (m)
2. **Mass** - kilogram (kg)
3. **Time** - second (s)
4. **Temperature** - kelvin (K)
5. **Electric Current** - ampere (A)
6. **Amount of Substance** - mole (mol)
7. **Luminous Intensity** - candela (cd)

## Dimensional Analysis
Dimensions are the powers to which fundamental quantities must be raised to represent a given physical quantity.

### Examples:
- Velocity = [L T⁻¹]
- Acceleration = [L T⁻²]
- Force = [M L T⁻²]

## Significant Figures
Rules for counting significant figures:
1. All non-zero digits are significant
2. Zeros between non-zero digits are significant
3. Leading zeros are not significant
4. Trailing zeros after decimal point are significant`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'What is the SI unit of length?',
                                options: ['Centimeter', 'Meter', 'Kilometer', 'Mile'],
                                correctAnswer: 1
                            },
                            {
                                id: 'q2',
                                question: 'The dimension of force is:',
                                options: ['[M L T⁻¹]', '[M L T⁻²]', '[M L² T⁻²]', '[M L⁻¹ T⁻²]'],
                                correctAnswer: 1
                            },
                            {
                                id: 'q3',
                                question: 'How many fundamental quantities are there in SI system?',
                                options: ['5', '6', '7', '8'],
                                correctAnswer: 2
                            }
                        ],
                        completed: false
                    },
                    {
                        id: 'ph-2',
                        name: 'Motion in a Straight Line',
                        description: 'Understand kinematics and equations of motion',
                        duration: '60 mins',
                        estimatedTimeMins: 60,
                        difficulty: 'medium',
                        weightage: 4,
                        prerequisites: ['ph-1'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Motion in a Straight Line

## Introduction to Kinematics
Kinematics is the study of motion without considering the forces causing it.

## Key Concepts

### Position and Displacement
- **Position**: Location of an object at a particular instant
- **Displacement**: Change in position (vector quantity)

### Speed and Velocity
- **Speed** = Distance / Time (scalar)
- **Velocity** = Displacement / Time (vector)

### Acceleration
Rate of change of velocity with time.
a = (v - u) / t

## Equations of Motion
1. v = u + at
2. s = ut + ½at²
3. v² = u² + 2as

Where:
- u = initial velocity
- v = final velocity
- a = acceleration
- t = time
- s = displacement`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'Displacement is a:',
                                options: ['Scalar quantity', 'Vector quantity', 'Neither', 'Both'],
                                correctAnswer: 1
                            },
                            {
                                id: 'q2',
                                question: 'Which equation is correct for uniformly accelerated motion?',
                                options: ['v = u - at', 'v = u + at', 'v = ut + a', 'v = a/t'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    },
                    {
                        id: 'ph-3',
                        name: 'Laws of Motion',
                        description: "Newton's three laws of motion and their applications",
                        duration: '75 mins',
                        estimatedTimeMins: 75,
                        difficulty: 'hard',
                        weightage: 8,
                        prerequisites: ['ph-2'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Laws of Motion

## Newton's First Law (Law of Inertia)
An object at rest stays at rest, and an object in motion stays in motion with the same velocity, unless acted upon by an external force.

## Newton's Second Law
F = ma

The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.

## Newton's Third Law
For every action, there is an equal and opposite reaction.

## Applications
- Friction
- Tension in strings
- Normal force
- Free body diagrams`,
                        quiz: [
                            {
                                id: 'q1',
                                question: "Newton's first law is also called:",
                                options: ['Law of force', 'Law of inertia', 'Law of action', 'Law of momentum'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    },
                    {
                        id: 'ph-4',
                        name: 'Work, Energy and Power',
                        description: 'Understand work-energy theorem and conservation of energy',
                        duration: '60 mins',
                        estimatedTimeMins: 60,
                        difficulty: 'medium',
                        weightage: 5,
                        prerequisites: ['ph-3'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Work, Energy and Power

## Work
Work done by a constant force:
W = F · d · cos(θ)

## Energy
### Kinetic Energy
KE = ½mv²

### Potential Energy
PE = mgh (gravitational)
PE = ½kx² (elastic)

## Conservation of Energy
Total mechanical energy remains constant in a conservative system.

## Power
Rate of doing work:
P = W/t = F · v`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'The SI unit of power is:',
                                options: ['Joule', 'Newton', 'Watt', 'Pascal'],
                                correctAnswer: 2
                            }
                        ],
                        completed: false
                    },
                    {
                        id: 'ph-5',
                        name: 'Rotational Motion',
                        description: 'Learn about circular motion, torque, and angular momentum',
                        duration: '90 mins',
                        estimatedTimeMins: 90,
                        difficulty: 'hard',
                        weightage: 10,
                        prerequisites: ['ph-4'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Rotational Motion

## Angular Displacement, Velocity, and Acceleration
- Angular displacement (θ) - measured in radians
- Angular velocity (ω) = dθ/dt
- Angular acceleration (α) = dω/dt

## Moment of Inertia
I = Σmᵢrᵢ²

## Torque
τ = r × F

## Angular Momentum
L = Iω

## Conservation of Angular Momentum
If no external torque acts, angular momentum is conserved.`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'The SI unit of angular velocity is:',
                                options: ['rad', 'rad/s', 'rad/s²', 'degree/s'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    }
                ]
            },
            {
                id: 'ph-u2',
                name: 'Modern Physics',
                icon: '⚛️',
                weightage: 15,
                difficulty: "Medium",
                topics: [
                    {
                        id: 'ph-6', // New logical ID for consistency, though kept unique
                        name: 'Dual Nature of Radiation',
                        description: 'Photoelectric effect and matter waves',
                        duration: '50 mins',
                        estimatedTimeMins: 50,
                        difficulty: 'medium',
                        price: 'paid',
                        weightage: 6,
                        prerequisites: [],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: 'Detailed notes on Dual Nature...',
                        quiz: [],
                        completed: false
                    }
                ]
            }
        ]
    },
    chemistry: {
        id: 'chemistry',
        name: 'Chemistry',
        icon: '🧪',
        color: '#10B981',
        description: 'Explore the world of atoms and molecules',
        weightage: 'HIGH',
        examTag: 'JEE/NEET',
        totalUnits: 2,
        units: [
            {
                id: 'ch-u1',
                name: 'Physical Chemistry',
                icon: '⚗️',
                weightage: 30, // High
                difficulty: "Easy",
                topics: [
                    {
                        id: 'ch-1',
                        name: 'Some Basic Concepts of Chemistry',
                        description: 'Understanding matter, atoms, molecules, and mole concept',
                        duration: '50 mins',
                        estimatedTimeMins: 50,
                        difficulty: 'easy',
                        weightage: 3,
                        prerequisites: [],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Some Basic Concepts of Chemistry

## Matter and Its Classification
Matter is anything that occupies space and has mass.

### Classification:
1. **Pure Substances**: Elements and Compounds
2. **Mixtures**: Homogeneous and Heterogeneous

## Atomic and Molecular Mass
- **Atomic Mass Unit (amu)**: 1/12th of C-12 atom
- **Molecular Mass**: Sum of atomic masses

## Mole Concept
- 1 mole = 6.022 × 10²³ entities (Avogadro's number)
- Molar mass = Mass per mole of substance`,
                        quiz: [
                            {
                                id: 'q1',
                                question: "Avogadro's number is approximately:",
                                options: ['6.022 × 10²²', '6.022 × 10²³', '6.022 × 10²⁴', '6.022 × 10²⁵'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    },
                    {
                        id: 'ch-2',
                        name: 'Structure of Atom',
                        description: 'Learn about atomic models and quantum mechanics',
                        duration: '70 mins',
                        estimatedTimeMins: 70,
                        difficulty: 'medium',
                        weightage: 6,
                        prerequisites: ['ch-1'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Structure of Atom

## Atomic Models
1. **Thomson's Model**: Plum pudding model
2. **Rutherford's Model**: Nuclear model
3. **Bohr's Model**: Quantized orbits

## Quantum Mechanical Model
- Wave-particle duality
- Heisenberg's uncertainty principle
- Schrödinger equation

## Quantum Numbers
1. Principal (n)
2. Azimuthal (l)
3. Magnetic (mₗ)
4. Spin (mₛ)`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'Who proposed the nuclear model of atom?',
                                options: ['Thomson', 'Rutherford', 'Bohr', 'Dalton'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    }
                ]
            },
            {
                id: 'ch-u2',
                name: 'Inorganic Chemistry',
                icon: '🧊',
                weightage: 25,
                difficulty: "Hard",
                topics: [
                    {
                        id: 'ch-3',
                        name: 'Chemical Bonding',
                        description: 'Ionic, covalent, and metallic bonding',
                        duration: '80 mins',
                        estimatedTimeMins: 80,
                        difficulty: 'hard',
                        weightage: 8,
                        prerequisites: ['ch-2'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Chemical Bonding

## Types of Bonds
1. **Ionic Bond**: Transfer of electrons
2. **Covalent Bond**: Sharing of electrons
3. **Metallic Bond**: Sea of electrons

## VSEPR Theory
Valence Shell Electron Pair Repulsion theory predicts molecular geometry.

## Hybridization
- sp: Linear
- sp²: Trigonal planar
- sp³: Tetrahedral`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'sp³ hybridization gives what geometry?',
                                options: ['Linear', 'Trigonal planar', 'Tetrahedral', 'Octahedral'],
                                correctAnswer: 2
                            }
                        ],
                        completed: false
                    },
                    {
                        id: 'ch-4',
                        name: 'Periodic Table',
                        description: 'Periodic trends and properties of elements',
                        duration: '55 mins',
                        estimatedTimeMins: 55,
                        difficulty: 'medium',
                        weightage: 4,
                        prerequisites: [],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Periodic Table

## Modern Periodic Law
Properties of elements are periodic functions of their atomic numbers.

## Periodic Trends
1. **Atomic radius**: Decreases across a period, increases down a group
2. **Ionization energy**: Increases across a period, decreases down a group
3. **Electronegativity**: Increases across a period, decreases down a group

## Classification of Elements
- s-block, p-block, d-block, f-block elements`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'Atomic radius generally _____ across a period.',
                                options: ['Increases', 'Decreases', 'Remains same', 'First increases then decreases'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    }
                ]
            }
        ]
    },
    mathematics: {
        id: 'mathematics',
        name: 'Mathematics',
        icon: '📐',
        color: '#8B5CF6',
        description: 'Build strong foundations in mathematical concepts',
        weightage: 'HIGH',
        examTag: 'JEE',
        totalUnits: 2,
        units: [
            {
                id: 'ma-u1',
                name: 'Algebra & Calculus',
                icon: '∫',
                weightage: 40,
                difficulty: "Hard",
                topics: [
                    {
                        id: 'ma-1',
                        name: 'Sets and Functions',
                        description: 'Understanding sets, relations, and functions',
                        duration: '55 mins',
                        estimatedTimeMins: 55,
                        difficulty: 'easy',
                        weightage: 3,
                        prerequisites: [],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Sets and Functions

## Sets
A set is a well-defined collection of distinct objects.

### Operations on Sets
- Union (A ∪ B)
- Intersection (A ∩ B)
- Difference (A - B)
- Complement (A')

## Relations
A relation R from set A to set B is a subset of A × B.

## Functions
A function f: A → B is a special relation where each element of A has exactly one image in B.

### Types of Functions
- One-one (Injective)
- Onto (Surjective)
- Bijective`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'A function that is both one-one and onto is called:',
                                options: ['Injective', 'Surjective', 'Bijective', 'Reflexive'],
                                correctAnswer: 2
                            }
                        ],
                        completed: false
                    },
                    {
                        id: 'ma-3',
                        name: 'Calculus - Limits and Derivatives',
                        description: 'Introduction to limits, continuity, and differentiation',
                        duration: '90 mins',
                        estimatedTimeMins: 90,
                        difficulty: 'hard',
                        weightage: 10,
                        prerequisites: ['ma-1'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Limits and Derivatives

## Limits
lim(x→a) f(x) = L means f(x) approaches L as x approaches a.

### Important Limits
- lim(x→0) (sin x)/x = 1
- lim(x→∞) (1 + 1/x)^x = e

## Derivatives
f'(x) = lim(h→0) [f(x+h) - f(x)] / h

### Rules of Differentiation
1. Power rule: d/dx(xⁿ) = nxⁿ⁻¹
2. Product rule: d/dx(uv) = u'v + uv'
3. Quotient rule: d/dx(u/v) = (u'v - uv')/v²
4. Chain rule: d/dx[f(g(x))] = f'(g(x)) · g'(x)`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'The derivative of x³ is:',
                                options: ['x²', '2x²', '3x²', '3x'],
                                correctAnswer: 2
                            }
                        ],
                        completed: false
                    },
                    {
                        id: 'ma-4',
                        name: 'Integration',
                        description: 'Indefinite and definite integrals',
                        duration: '85 mins',
                        estimatedTimeMins: 85,
                        difficulty: 'hard',
                        weightage: 9,
                        prerequisites: ['ma-3'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Integration

## Indefinite Integrals
∫f(x)dx represents the antiderivative of f(x).

### Basic Integrals
- ∫xⁿ dx = xⁿ⁺¹/(n+1) + C
- ∫sin x dx = -cos x + C
- ∫cos x dx = sin x + C
- ∫eˣ dx = eˣ + C

## Definite Integrals
∫[a to b] f(x)dx represents the area under the curve.

### Properties
1. ∫[a to b] f(x)dx = -∫[b to a] f(x)dx
2. ∫[a to b] f(x)dx = ∫[a to c] f(x)dx + ∫[c to b] f(x)dx`,
                        quiz: [
                            {
                                id: 'q1',
                                question: '∫sin x dx = ?',
                                options: ['cos x + C', '-cos x + C', 'sin x + C', '-sin x + C'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    }
                ]
            },
            {
                id: 'ma-u2',
                name: 'Trigonometry',
                icon: '▲',
                weightage: 15,
                difficulty: "Medium",
                topics: [
                    {
                        id: 'ma-2',
                        name: 'Trigonometry',
                        description: 'Trigonometric ratios, identities, and equations',
                        duration: '75 mins',
                        estimatedTimeMins: 75,
                        difficulty: 'medium',
                        weightage: 6,
                        prerequisites: [],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Trigonometry

## Trigonometric Ratios
- sin θ = Opposite / Hypotenuse
- cos θ = Adjacent / Hypotenuse
- tan θ = Opposite / Adjacent

## Important Identities
1. sin²θ + cos²θ = 1
2. 1 + tan²θ = sec²θ
3. 1 + cot²θ = csc²θ

## Compound Angles
- sin(A + B) = sinA cosB + cosA sinB
- cos(A + B) = cosA cosB - sinA sinB`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'sin²θ + cos²θ = ?',
                                options: ['0', '1', '2', 'sin θ cos θ'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    }
                ]
            }
        ]
    },
    biology: {
        id: 'biology',
        name: 'Biology',
        icon: '🧬',
        color: '#EC4899',
        description: 'Discover the science of life',
        weightage: 'HIGH',
        examTag: 'NEET',
        totalUnits: 2,
        units: [
            {
                id: 'bi-u1',
                name: 'Diversity in Living World',
                icon: '🌿',
                weightage: 20,
                difficulty: "Easy",
                topics: [
                    {
                        id: 'bi-1',
                        name: 'The Living World',
                        description: 'Introduction to biology and classification',
                        duration: '45 mins',
                        estimatedTimeMins: 45,
                        difficulty: 'easy',
                        weightage: 3,
                        prerequisites: [],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# The Living World

## What is Living?
Living organisms exhibit:
- Growth
- Reproduction
- Metabolism
- Cellular organization
- Consciousness

## Taxonomy
The science of identification, nomenclature, and classification.

### Taxonomic Hierarchy
Kingdom → Phylum → Class → Order → Family → Genus → Species

## Binomial Nomenclature
Two-part naming system introduced by Linnaeus.
Example: Homo sapiens`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'Who introduced binomial nomenclature?',
                                options: ['Darwin', 'Linnaeus', 'Mendel', 'Lamarck'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    }
                ]
            },
            {
                id: 'bi-u2',
                name: 'Cell Biology & Genetics',
                icon: '🧬',
                weightage: 35,
                difficulty: "Medium",
                topics: [
                    {
                        id: 'bi-2',
                        name: 'Cell Structure and Function',
                        description: 'Understanding the basic unit of life',
                        duration: '70 mins',
                        estimatedTimeMins: 70,
                        difficulty: 'medium',
                        weightage: 7,
                        prerequisites: ['bi-1'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Cell Structure and Function

## Cell Theory
1. All living organisms are made of cells
2. Cell is the basic unit of life
3. All cells arise from pre-existing cells

## Types of Cells
1. **Prokaryotic**: No membrane-bound nucleus (bacteria)
2. **Eukaryotic**: True nucleus with membrane (plants, animals)

## Cell Organelles
- Nucleus: Contains genetic material
- Mitochondria: Powerhouse of the cell
- Chloroplast: Photosynthesis (in plants)
- Endoplasmic Reticulum: Protein and lipid synthesis
- Golgi Apparatus: Packaging and secretion`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'Which organelle is called the powerhouse of the cell?',
                                options: ['Nucleus', 'Mitochondria', 'Chloroplast', 'Ribosome'],
                                correctAnswer: 1
                            }
                        ],
                        completed: false
                    },
                    {
                        id: 'bi-3',
                        name: 'Genetics and Heredity',
                        description: "Mendel's laws and inheritance patterns",
                        duration: '80 mins',
                        estimatedTimeMins: 80,
                        difficulty: 'hard',
                        weightage: 10,
                        prerequisites: ['bi-2'],
                        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                        notes: `# Genetics and Heredity

## Mendel's Laws
1. **Law of Dominance**: One allele dominates over the other
2. **Law of Segregation**: Alleles separate during gamete formation
3. **Law of Independent Assortment**: Genes for different traits assort independently

## DNA Structure
- Double helix structure
- Sugar-phosphate backbone
- Nitrogenous bases: A, T, G, C
- A pairs with T, G pairs with C

## Central Dogma
DNA → RNA → Protein`,
                        quiz: [
                            {
                                id: 'q1',
                                question: 'Adenine pairs with:',
                                options: ['Guanine', 'Cytosine', 'Thymine', 'Uracil'],
                                correctAnswer: 2
                            }
                        ],
                        completed: false
                    }
                ]
            }
        ]
    }
};

export const notifications = [
    {
        id: 1,
        title: 'Welcome to EntrancePath!',
        message: 'Start your learning journey today. Explore subjects and track your progress.',
        date: '2026-01-20',
        read: false,
        type: 'info'
    },
    {
        id: 2,
        title: 'New Physics Chapter Added',
        message: 'Rotational Motion chapter is now available with video lectures and notes.',
        date: '2026-01-19',
        read: false,
        type: 'update'
    },
    {
        id: 3,
        title: 'Career Path Coming Soon',
        message: 'Our college guidance feature will be launching next month. Stay tuned!',
        date: '2026-01-18',
        read: true,
        type: 'announcement'
    },
    {
        id: 4,
        title: 'Complete Your Profile',
        message: 'Add your target year and preferred college state for personalized recommendations.',
        date: '2026-01-17',
        read: true,
        type: 'reminder'
    }
];

export const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry'
];


