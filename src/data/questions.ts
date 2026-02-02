
export interface Question {
    id: number;
    text: string;
    options: string[];
    correctIndex: number;
    type: 'logic' | 'pattern' | 'math' | 'spatial';
}

export const questions: Question[] = [
    {
        "id": 1,
        "text": "Complete the sequence: 2, 6, 12, 20, 30, ?",
        "options": ["36", "40", "42", "50"],
        "correctIndex": 2,
        "type": "math"
    },
    {
        "id": 2,
        "text": "Which number should replace the question mark? 121, 144, 169, 196, ?",
        "options": ["215", "225", "245", "256"],
        "correctIndex": 1,
        "type": "math"
    },
    {
        "id": 3,
        "text": "If all Bloops are Razzies and all Razzies are Lurgs, then all Bloops are definitely Lurgs. Is this statement:",
        "options": ["True", "False", "Insufficient Information", "Only true if Lurgs are Razzies"],
        "correctIndex": 0,
        "type": "logic"
    },
    {
        "id": 4,
        "text": "Which shape logically follows? Circle, Triangle, Square, Pentagon, ?",
        "options": ["Hexagon", "Octagon", "Rhombus", "Heptagon"],
        "correctIndex": 0,
        "type": "pattern"
    },
    {
        "id": 5,
        "text": "Find the missing number in the sequence: 1, 1, 2, 3, 5, 8, 13, ?",
        "options": ["18", "21", "24", "26"],
        "correctIndex": 1,
        "type": "math"
    },
    {
        "id": 6,
        "text": "If 'LIGHT' is coded as 'MJHIU', how is 'FLAME' coded?",
        "options": ["GMBNF", "GLBNF", "GMCNE", "GMBMF"],
        "correctIndex": 0,
        "type": "pattern"
    },
    {
        "id": 7,
        "text": "Which of the following is the odd one out?",
        "options": ["27", "64", "81", "125"],
        "correctIndex": 2,
        "type": "logic"
    },
    {
        "id": 8,
        "text": "What is the next number in the series: 3, 8, 15, 24, 35, ?",
        "options": ["44", "46", "48", "50"],
        "correctIndex": 2,
        "type": "math"
    },
    {
        "id": 9,
        "text": "A cube is painted red on all sides and then cut into 27 small equal cubes. How many small cubes have exactly two sides painted red?",
        "options": ["8", "12", "10", "6"],
        "correctIndex": 1,
        "type": "spatial"
    },
    {
        "id": 10,
        "text": "If WATER is coded as 23-1-20-5-18, what is OCEAN?",
        "options": ["15-3-5-1-14", "14-2-4-0-13", "16-4-6-2-15", "15-4-5-2-14"],
        "correctIndex": 0,
        "type": "pattern"
    },
    {
        "id": 11,
        "text": "Find the missing number: 7, 10, 8, 11, 9, 12, ?",
        "options": ["10", "13", "15", "7"],
        "correctIndex": 0,
        "type": "math"
    },
    {
        "id": 12,
        "text": "Which word does not belong with the others?",
        "options": ["Ozone", "Argon", "Helium", "Neon"],
        "correctIndex": 0,
        "type": "logic"
    },
    {
        "id": 13,
        "text": "Look at this series: 36, 34, 30, 28, 24, ... What number should come next?",
        "options": ["20", "22", "23", "26"],
        "correctIndex": 1,
        "type": "math"
    },
    {
        "id": 14,
        "text": "If 5 machines take 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?",
        "options": ["100 minutes", "50 minutes", "5 minutes", "25 minutes"],
        "correctIndex": 2,
        "type": "logic"
    },
    {
        "id": 15,
        "text": "In a certain code, '253' means 'books are old', '546' means 'man is old', and '378' means 'buy good books'. What digit stands for 'are'?",
        "options": ["2", "5", "3", "6"],
        "correctIndex": 0,
        "type": "logic"
    },
    {
        "id": 16,
        "text": "Complete the logic: 16:64 :: 25:?",
        "options": ["100", "125", "150", "200"],
        "correctIndex": 1,
        "type": "math"
    },
    {
        "id": 17,
        "text": "Which concludes the pattern? 1, 4, 27, 256, ?",
        "options": ["625", "1024", "3125", "4096"],
        "correctIndex": 2,
        "type": "math"
    },
    {
        "id": 18,
        "text": "A man walks 3km North, then 4km East. How far is he from his starting point?",
        "options": ["7km", "5km", "6km", "1km"],
        "correctIndex": 1,
        "type": "spatial"
    },
    {
        "id": 19,
        "text": "Which number is the missing one? 3, 7, 15, 31, 63, ?",
        "options": ["95", "127", "128", "131"],
        "correctIndex": 1,
        "type": "math"
    },
    {
        "id": 20,
        "text": "If you rearrange the letters 'RAIBBT', you would have the name of an:",
        "options": ["Animal", "City", "Ocean", "Fruit"],
        "correctIndex": 0,
        "type": "logic"
    },
    {
        "id": 21,
        "text": "What replaces the question mark? 8 : 24 :: 12 : ?",
        "options": ["36", "48", "24", "30"],
        "correctIndex": 0,
        "type": "math"
    },
    {
        "id": 22,
        "text": "A clock shows 3:15. If the minute hand points East, which way does the hour hand point (approximately)?",
        "options": ["North", "South", "East", "West"],
        "correctIndex": 2,
        "type": "spatial"
    },
    {
        "id": 23,
        "text": "Which fraction is the largest?",
        "options": ["3/4", "7/8", "4/5", "9/10"],
        "correctIndex": 3,
        "type": "math"
    },
    {
        "id": 24,
        "text": "Complete the series: J14, L16, N18, P20, ?",
        "options": ["R22", "S21", "Q22", "R24"],
        "correctIndex": 0,
        "type": "pattern"
    },
    {
        "id": 25,
        "text": "In a group of 15 people, 7 read French, 8 read English, and 3 read both. How many read neither?",
        "options": ["0", "3", "2", "5"],
        "correctIndex": 1,
        "type": "logic"
    }
];
