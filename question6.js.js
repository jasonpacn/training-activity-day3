var record = [
    {
        "Name": "Gibo",
        "Age": 16,
        "SkillSet": [
            { "Skill": "SAP UI5" },
            { "Skill": "SAP HANA" }
        ]
    },
    {
        "Name": "Patrick",
        "Age": 22,
        "SkillSet": [
            { "Skill": "SAP UI5" },
            { "Skill": "SAP HANA" },
            { "Skill": "SAP ABAP" }
        ]
    },
    {
        "Name": "MJ",
        "Age": 24,
        "SkillSet": [
            { "Skill": "SAP HANA" }
        ]
    }
];

let maxSkills = 0;
let topPerson = null;

for (let i = 0; i < record.length; i++) {
    let skillCount = record[i].SkillSet.length;
    if (skillCount > maxSkills) {
        maxSkills = skillCount;
        topPerson = record[i];
    }
}

console.log("Name:", topPerson.Name);
console.log("Age:", topPerson.Age);
