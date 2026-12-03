
/* =========================================
   PENTVARS SPORTS ACADEMY
   WEBSITE JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

        // HOMEPAGE SEARCH USING JQUERY

    if (typeof jQuery !== "undefined") {

        $("#site-search-form").on("submit", function (event) {

            event.preventDefault();

            const searchTerm = $("#site-search").val().trim().toLowerCase();
            const searchMessage = $("#search-message");

            if (searchTerm === "") {
                searchMessage.text("Please enter a search term.");
                return;
            }

            const searchableItems = $("main h1, main h2, main h3, main p, main a");
            let matchFound = false;

            searchableItems.each(function () {

                const content = $(this).text().toLowerCase();

                if (content.includes(searchTerm)) {

                    matchFound = true;

                    $("html, body").animate({
                        scrollTop: $(this).offset().top - 120
                    }, 600);

                    $(this).attr("tabindex", "-1").trigger("focus");

                    searchMessage.text("Search result found for: " + searchTerm);

                    return false;
                }

            });

            if (!matchFound) {
                searchMessage.text("No matching content found. Please try another search.");
            }

        });

    }

    // MOBILE NAVIGATION

    const navToggle = document.querySelector(".nav-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (navToggle && mainNav) {

        navToggle.addEventListener("click", function () {

            const isOpen = mainNav.classList.toggle("active");

            navToggle.setAttribute("aria-expanded", isOpen);

            navToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            navToggle.textContent = isOpen ? "✕" : "☰";

        });

    }

    // CLOSE MOBILE MENU AFTER SELECTING A LINK

    if (mainNav) {

        const navLinks = mainNav.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                mainNav.classList.remove("active");

                if (navToggle) {
                    navToggle.setAttribute("aria-expanded", "false");
                    navToggle.setAttribute(
                        "aria-label",
                        "Open navigation menu"
                    );
                    navToggle.textContent = "☰";
                }

            });

        });

    }

       // UPDATE COPYRIGHT YEAR

    const copyrightYear = document.querySelector("#copyright-year");

    if (copyrightYear) {
        copyrightYear.textContent = new Date().getFullYear();
    }

  // REGISTRATION FORM VALIDATION AND EMAIL SUBMISSION

    const registrationForm = document.querySelector("#registration-form");

    if (registrationForm) {

        registrationForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const captchaAnswer = document.querySelector("#captcha-answer");
            const feedback = document.querySelector("#registration-feedback");

            if (captchaAnswer && captchaAnswer.value.trim() !== "7") {

                feedback.textContent = "Incorrect answer. Please solve the CAPTCHA correctly.";
                feedback.classList.add("error");
                feedback.classList.remove("success");

                captchaAnswer.focus();

                return;
            }

            const formData = new FormData(registrationForm);

            const fullName = formData.get("full_name");
            const email = formData.get("email");
            const phone = formData.get("phone");
            const age = formData.get("age");
            const gender = formData.get("gender");
            const sport = formData.get("sport");
            const message = formData.get("message") || "None provided";
            const newsletter = formData.get("newsletter") ? "Yes" : "No";

            const subject = encodeURIComponent(
                "New SRC Sports Academy Registration - " + fullName
            );

            const body = encodeURIComponent(
                "NEW ACADEMY REGISTRATION\n\n" +
                "Full Name: " + fullName + "\n" +
                "Email Address: " + email + "\n" +
                "Phone Number: " + phone + "\n" +
                "Age: " + age + "\n" +
                "Gender: " + gender + "\n" +
                "Preferred Sport: " + sport + "\n" +
                "Additional Information: " + message + "\n" +
                "Newsletter Subscription: " + newsletter
            );

            const mailtoLink =
                "mailto:emmanuelfayah35@gmail.com?subject=" +
                subject +
                "&body=" +
                body;

            feedback.textContent =
                "Your registration is ready. Your email application should open so you can send it to the academy.";

            feedback.classList.remove("error");
            feedback.classList.add("success");

            window.location.href = mailtoLink;

        });

    }

   
    // BOOKING FORM VALIDATION AND EMAIL SUBMISSION

    const bookingForm = document.querySelector("#booking-form");

    if (bookingForm) {

        const bookingDate = document.querySelector("#booking-date");

        // Prevent users from selecting a past date.
        if (bookingDate) {
            const today = new Date();
            const localToday = new Date(
                today.getTime() - today.getTimezoneOffset() * 60000
            ).toISOString().split("T")[0];

            bookingDate.min = localToday;
        }

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const feedback = document.querySelector("#booking-feedback");

            if (!feedback) {
                return;
            }

            // Collect booking form information.
            const formData = new FormData(bookingForm);

            const fullName = formData.get("full_name");
            const email = formData.get("email");
            const phone = formData.get("phone");
            const sport = document.querySelector("#booking-sport")
                .selectedOptions[0].text;
            const preferredDate = formData.get("preferred_date");
            const preferredTime = formData.get("preferred_time");
            const participants = formData.get("participants");
            const message = formData.get("message") || "None provided";

            // Prepare the email.
            const subject = encodeURIComponent(
                "New SRC Sports Academy Booking Request - " + fullName
            );

            const body = encodeURIComponent(
                "NEW BOOKING REQUEST\n\n" +
                "Full Name: " + fullName + "\n" +
                "Email Address: " + email + "\n" +
                "Phone Number: " + phone + "\n" +
                "Sporting Activity: " + sport + "\n" +
                "Preferred Date: " + preferredDate + "\n" +
                "Preferred Time: " + preferredTime + "\n" +
                "Number of Participants: " + participants + "\n" +
                "Additional Information: " + message
            );

            const mailtoLink =
                "mailto:emmanuelfayah35@gmail.com?subject=" +
                subject +
                "&body=" +
                body;

            feedback.textContent =
                "Your booking request is ready. Your email application should open so you can send it to the academy.";

            feedback.classList.remove("error");
            feedback.classList.add("success");

            // Open the visitor's email application.
            window.location.href = mailtoLink;

        });

    }


        // HOMEPAGE VIEW COUNTER
    const pageViewsDisplay = document.querySelector("#page-views");

    if (pageViewsDisplay) {
        let pageViews = Number(localStorage.getItem("pentvarsHomepageViews")) || 0;

        pageViews++;

        localStorage.setItem("pentvarsHomepageViews", pageViews);

        pageViewsDisplay.textContent = pageViews;
    }

    // COMMUNITY QUESTIONS FORUM
    const communityQuestionForm = document.querySelector(
        "#community-question-form"
    );

    if (communityQuestionForm) {
        communityQuestionForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.querySelector("#forum-name").value.trim();
            const email = document.querySelector("#forum-email").value.trim();
            const topic = document.querySelector("#forum-topic").value;
            const question = document.querySelector("#forum-question").value.trim();

            const subject = encodeURIComponent(
                "SRC Sports Academy - " + topic + " Question"
            );

            const body = encodeURIComponent(
                "Community Forum Question\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Sports Topic: " + topic + "\n\n" +
                "Question:\n" + question
            );

            const mailtoLink =
                "mailto:emmanuelfayah35@gmail.com?subject=" +
                subject +
                "&body=" +
                body;

            window.location.href = mailtoLink;

            document.querySelector("#forum-feedback").textContent =
                "Your email application should open with your question ready to send. Please send the email to complete your submission.";
        });
    }

        // NEWSLETTER SUBSCRIPTION

    const newsletterForm = document.querySelector("#newsletter-form");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.querySelector("#newsletter-email").value.trim();
            const feedback = document.querySelector("#newsletter-feedback");

            const subject = encodeURIComponent(
                "New SRC Sports Academy Newsletter Subscription"
            );

            const body = encodeURIComponent(
                "NEWSLETTER SUBSCRIPTION REQUEST\n\n" +
                "Email Address: " + email + "\n\n" +
                "Please add this email address to the academy newsletter mailing list."
            );

            const mailtoLink =
                "mailto:emmanuelfayah35@gmail.com?subject=" +
                subject +
                "&body=" +
                body;

            feedback.textContent =
                "Your subscription request is ready. Please send the email to complete your subscription.";

            window.location.href = mailtoLink;

        });

    }

    // COACHES AND TRAINERS MANAGEMENT PORTAL

    const teamForm = document.querySelector("#team-form");
    const scheduleForm = document.querySelector("#schedule-form");
    const playerForm = document.querySelector("#player-form");

    if (teamForm && scheduleForm && playerForm) {

        // Load saved portal information.
        function loadPortalData(key) {
            try {
                return JSON.parse(localStorage.getItem(key)) || [];
            } catch (error) {
                return [];
            }
        }

        let academyTeams = loadPortalData("academyTeams");
        let academySchedules = loadPortalData("academySchedules");
        let academyPlayers = loadPortalData("academyPlayers");

        // Save portal information in this browser.
        function savePortalData() {
            localStorage.setItem("academyTeams", JSON.stringify(academyTeams));
            localStorage.setItem("academySchedules", JSON.stringify(academySchedules));
            localStorage.setItem("academyPlayers", JSON.stringify(academyPlayers));
        }

        // Display information safely.
        function createPortalItem(container, title, details) {
            const item = document.createElement("div");
            item.className = "portal-list-item";

            const heading = document.createElement("strong");
            heading.textContent = title;

            const description = document.createElement("p");
            description.textContent = details;

            item.appendChild(heading);
            item.appendChild(description);
            container.appendChild(item);
        }

        // Update team selection fields.
        function updateTeamOptions() {
            const scheduleTeam = document.querySelector("#schedule-team");
            const playerTeam = document.querySelector("#player-team");

            scheduleTeam.innerHTML = '<option value="">Select a team</option>';
            playerTeam.innerHTML = '<option value="">Select a team</option>';

            academyTeams.forEach(function (team) {
                const scheduleOption = document.createElement("option");
                scheduleOption.value = team.id;
                scheduleOption.textContent = team.name;
                scheduleTeam.appendChild(scheduleOption);

                const playerOption = document.createElement("option");
                playerOption.value = team.id;
                playerOption.textContent = team.name;
                playerTeam.appendChild(playerOption);
            });
        }

        // Display saved teams.
        function displayTeams() {
            const list = document.querySelector("#team-list");
            list.innerHTML = "";

            academyTeams.forEach(function (team) {
                createPortalItem(list, team.name, "Sport: " + team.sport);
            });

            updateTeamOptions();
        }

        // Display saved training schedules.
        function displaySchedules() {
            const list = document.querySelector("#schedule-list");
            list.innerHTML = "";

            academySchedules.forEach(function (schedule) {
                const team = academyTeams.find(function (item) {
                    return item.id === schedule.teamId;
                });

                createPortalItem(
                    list,
                    team ? team.name : "Team",
                    "Date: " + schedule.date +
                    " | Time: " + schedule.time +
                    " | Location: " + schedule.location
                );
            });
        }

        // Display saved players.
        function displayPlayers() {
            const list = document.querySelector("#player-list");
            list.innerHTML = "";

            academyPlayers.forEach(function (player) {
                const team = academyTeams.find(function (item) {
                    return item.id === player.teamId;
                });

                createPortalItem(
                    list,
                    player.name,
                    "Team: " + (team ? team.name : "Not assigned") +
                    " | Position: " + player.position
                );
            });
        }

        // Add a new team.
        teamForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const teamName = document.querySelector("#team-name").value.trim();
            const teamSport = document.querySelector("#team-sport").value;

            if (!teamName || !teamSport) {
                return;
            }

            academyTeams.push({
                id: String(Date.now()),
                name: teamName,
                sport: teamSport
            });

            savePortalData();
            displayTeams();
            teamForm.reset();
        });

        // Add a training schedule.
        scheduleForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const teamId = document.querySelector("#schedule-team").value;
            const date = document.querySelector("#schedule-date").value;
            const time = document.querySelector("#schedule-time").value;
            const location = document.querySelector("#schedule-location").value.trim();

            if (!teamId || !date || !time || !location) {
                return;
            }

            academySchedules.push({
                teamId: teamId,
                date: date,
                time: time,
                location: location
            });

            savePortalData();
            displaySchedules();
            scheduleForm.reset();
        });

        // Add a player profile.
        playerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const playerName = document.querySelector("#player-name").value.trim();
            const teamId = document.querySelector("#player-team").value;
            const position = document.querySelector("#player-position").value.trim();

            if (!playerName || !teamId || !position) {
                return;
            }

            academyPlayers.push({
                name: playerName,
                teamId: teamId,
                position: position
            });

            savePortalData();
            displayPlayers();
            playerForm.reset();
        });

        // Prevent past training dates.
        const scheduleDate = document.querySelector("#schedule-date");

        if (scheduleDate) {
            const today = new Date();
            const localToday = new Date(
                today.getTime() - today.getTimezoneOffset() * 60000
            ).toISOString().split("T")[0];

            scheduleDate.min = localToday;
        }

        // Display previously saved information.
        displayTeams();
        displaySchedules();
        displayPlayers();

    }


});

// Activate the jQuery UI tooltip plugin
$(function () {
    $('a[title]').tooltip();
});


