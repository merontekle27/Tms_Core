import { Temporal } from "@js-temporal/polyfill";
import { Student, isStudent } from "./models/student.model.js";
import { AssessmentItem, calculateGrade } from "./models/assessment.model.js";
const quiz: AssessmentItem = {
id: "QUIZ-001",
kind: "quiz",
title: "SQL Basics",
correctAnswers: 8,
totalQuestions: 10,
};
const lab: AssessmentItem = {
id: "LAB-001",
kind: "lab",
title: "REST API Project",
functionalityScore: 85,
codeQualityScore: 90,
};
console.log(`Quiz grade: ${calculateGrade(quiz)}%`); // 80
console.log(`Lab grade: ${calculateGrade(lab)}%`); // 87
// Verify readonly try this line and check the compiler error:
//quiz.id = "QUIZ-999";
// ERROR: Cannot assign to 'id' because it is a read-only property
function processStudent(raw: unknown) {

    if (isStudent(raw)) {

        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";

        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);

    } else {

        console.error("Invalid student data received");

    }

}

processStudent({
    id: "STU-001",
    name: "Hana",
    enrollmentDate: Temporal.Now.instant(),
    gpa: 3.7
});

processStudent(42);
import { parseStudent } from "./models/student.model.js";

console.log(

    parseStudent({
        id: "STU-001",
        name: "Hana"
    })

);

console.log(

    parseStudent({
        id: "STU-002",
        name: "Meron"
    })

);

// This throws

parseStudent({

    id: 42,

    name: "Test"

});