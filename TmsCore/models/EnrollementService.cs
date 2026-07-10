public class EnrollmentService
{
public EnrollmentRecord ProcessRegistration(Student? student, Course? course)
{
 if (course is null)
        {
            throw new ArgumentNullException(nameof(course));
        }

        if (course.Capacity <= 0)
        {
            throw new InvalidOperationException("Course is full or has no available capacity.");
        }
        if (student is null)
{
    throw new ArgumentNullException(nameof(student));
}

        // TODO 2: Switch Expression

        string standing = student.GPA switch
        {
            >= 3.5m => "Honors",
            >= 2.5m => "GoodStanding",
            _ => "AcademicWarning"
        };

        Console.WriteLine($"{student.Name} is in {standing}.");

        // TODO 3: Return a new EnrollmentRecord

       return new EnrollmentRecord(
    student.Id,
    course.Code,
    DateTime.UtcNow
);
}
}