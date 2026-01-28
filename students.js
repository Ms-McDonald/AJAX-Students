// CREATE XMLHTTPREQUEST OBJECT HERE

xhr.onload = function () {
    if (/* CHECK THE STATUS OF THE REQUEST HERE */) {
        const data = /* PARSE THE RESPONSE HERE */
        const students = /* SAVE THE STUDENTS ARRAY HERE */

        const carouselContent = document.getElementById("carouselContent");

        for (/* CREATE A LOOP THAT GOES THROUGH THE ENTIRE ARRAY OF STUDENTS */) {
            const student = /* SAVE THE SINGLE STUDENT OF THE CURRENT ITERATION HERE */

            const slide = document.createElement("div");
            slide.className = "carousel-item";

            if (i === 0) {
                slide.classList.add("active");
            }

            let scheduleHTML = "";
            let addressHTML = "";

            // CREATE A FOR LOOP THAT GOES THROUGH ALL PARTS OF THE ADDRESS
            // SAVE EACH PART OF THE ADDRESS INTO A SINGLE STRING USING +=


            // CREATE A FOR LOOP THAT GOES THROUGH ALL CLASS OF THE SCHEDULE
            // SAVE EACH CLASS AS A LIST ITEM ELEMNT USING += AND A TEMPLATE LITERAL
            

            slide.innerHTML = `
                <div class="card student-card">
                    <div class="card-body">
                        <h3 class="card-title">
                            ${student.firstName} ${student.lastName}
                        </h3>

                        <p><strong>Student ID:</strong> ${student.studentId}</p>
                        <p><strong>Phone:</strong> ${student.phoneNumber}</p>
                        <p><strong>Address:</strong> ${addressHTML}</p>
                        <p><strong>GPA:</strong> ${student.gpa}</p>

                        <p class="label">Class Schedule:</p>
                        <ul>
                            ${scheduleHTML}
                        </ul>
                    </div>
                </div>
            `;


            /* APPEND THE SLIDE TO THE CAROUSEL CONTENT */
        }
    }
};

/* OPEN THE REQUEST */
/* SEND THE REQUEST */