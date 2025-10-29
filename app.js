// HOMEWORK 7 Tasks
// Define Variables for User Data
const name = "Kayleigh";
let hasDownloadedResume = false;

// Button Event

function myFunction() {
    alert ("Your resume is being downloaded sucessfully!");
    hasDownloadedResume = true;
    
    document.getElementById("mybtn").removeEventListener("click", myFunction);
}

document.getElementById("mybtn").addEventListener("click", myFunction);

// Greeting
function showGreeting(name) {
  return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

// When the page loads, display the greeting
window.onload = function() {
  const greetingText = showGreeting("Kayleigh");
  document.getElementById("greeting").textContent = greetingText;
};

// Deadline
function daysUntilDeadline(deadlineDate) {
  const today = new Date();
  const deadline = new Date(deadlineDate);

  const timeDifference = deadline - today; // milliseconds
  const daysLeft = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

  return daysLeft;
}

// Hypothetical project due on December 6, 2025
const remainingDays = daysUntilDeadline("2025-12-06");
document.getElementById("deadline").textContent =
  "Days left until project deadline: " + remainingDays;


// HOMEWORK 8 TASKS

// Skill Input
let skills = [];

function renderSkills() {
    $("#skillsList").empty();
    skills.forEach(function (skill, i) {
      const li = $("<li>")
        .addClass("card-body card h-100")   // match my other cards
        .attr("data-index", i);
      const title = $("<h6>").addClass("card-title mb-2").text(skill);
      const editBtn = $("<button>")
        .addClass("btn btn-sm btn-outline-primary edit me-2")
        .text("Edit");
      const delBtn = $("<button>")
        .addClass("btn btn-sm btn-outline-danger delete")
        .text("Delete");
      li.append(title, editBtn, delBtn);
      $("#skillsList").append(li);
    });
  }

$("#addSkillBtn").on("click", function (e) {
    e.preventDefault();  // Page doesn't reload
    const text = $("#skillInput").val().trim();
    if (!text) return;
    skills.push(text);
    renderSkills();
    $("#skillInput").val("").focus();
});

$("#skillsList").on("click", ".delete", function () {
    const index = $(this).closest("li").attr("data-index");
    $(this)
      .closest("li")
      .slideUp(200, function () {
        skills.splice(index, 1);
        renderSkills();
      });
});

$("#skillsList").on("click", ".edit", function () {
    const li = $(this).closest("li");
    const index = li.attr("data-index");
    const current = skills[index];
    li.html(
      `<input type='text' class='form-control mb-2' value='${current}'>
       <button class='btn btn-sm btn-primary save me-2'>Save</button>
       <button class='btn btn-sm btn-secondary cancel'>Cancel</button>`
    );
});

$("#skillsList").on("click", ".save", function () {
    const li = $(this).closest("li");
    const index = li.attr("data-index");
    const newText = li.find("input").val().trim();
    if (!newText) return;
    skills[index] = newText;
    renderSkills();
});

$("#skillsList").on("click", ".cancel", function () {
    renderSkills();
});

$("#skillInput").on("keydown", function(e){
  if(e.key === "Escape"){
    $(this).val(''); 
  }
}); 

// Navbar scroll
const navItems = [
  { id: "introduction", label: "Introduction" },
  { id: "education",    label: "Education"    },
  { id: "skills",       label: "Skills"       },
  { id: "projects",     label: "Projects"     },
  { id: "contact",      label: "Contact"      },
];

(function renderNav() {
  const navJQ = $(".navbar-nav");         // my nav-bar
  const resumeLiJQ = navJQ.children("li").last().detach(); // keeps the resume item intact

  navJQ.empty();                           

  navItems.forEach(item => {
    const liJQ = $("<li>").addClass("nav-item");
    const aJQ  = $("<a>")
      .addClass("nav-link")
      .attr("href", `#${item.id}`)
      .text(item.label);
    liJQ.append(aJQ);
    navJQ.append(liJQ);
  });

  navJQ.append(resumeLiJQ);                  // puts my resume back 
})();


$(".nav-link").on("click", function (e) {
    if (this.hash !== "") { 
      e.preventDefault();
      const target = this.hash;
      $("html, body").animate(
        { scrollTop: $(target).offset().top - 50 },
        100
      );
    }
});


// Project Listings Loop

// const projectTitles = ['Portfolio Upgrade', 'Final Project'];
// const projectDescs  = ['Add DOM features', 'Student Task Manager'];
// const projectDates  = ['2025-10-21', '2025-12-06']; 

// const projectsEl = document.getElementById('projects');



// Comparators and Equality - Deadlines

const projects = [
  {title: "Portfolio Upgrade", desc: "Add Dom Features + jQuery", deadline: new Date("2025-10-28"), imageURL: "./dom-project-upgrade-image.png" },
  {title: "Final Project", desc: "Student Task Manager", deadline: new Date("2025-12-06"), imageURL: "./coming_soon_project_image.jpg"},
];

projects.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

function statusFrom(deadlineStr) {
  const today = new Date();          
  const due   = new Date(deadlineStr); 
  return due > today ? 'Ongoing' : 'Completed';
}

function renderProjects() {
  const projectEl = $("#projectCardsDynamic");
  projectEl.empty();

  projects.forEach((p) => {     // forEach() is a cool for loop subsitute!
    const status = statusFrom(p.deadline);
    const badgeClass =
      status === "Ongoing" ? "bg-success" : "bg-secondary";

    const html = `
      <div class="col-md-4">
        <div class="card h-100 shadow-sm">
          <img src="${p.imageURL}" class="card-img-top" alt="${p.title}">
          <div class="card-body">
            <h5 class="card-title">
              ${p.title}
              <span class="badge ${badgeClass} ms-2">${status}</span>
            </h5>
            <p class="card-text">${p.desc}</p>
            <small class="text-muted">
              Deadline: ${p.deadline.toLocaleDateString()}
            </small>
          </div>
        </div>
      </div>`;
    projectEl.append(html);
  });
}

renderProjects();



// --- Download Tracker ---
let downloads = 0;
const dlBtn   = document.getElementById('mybtn');
const dlCount = document.getElementById('dlCount');

if (dlBtn && dlCount) {
  dlBtn.addEventListener('click', () => {
  
    downloads++;
    dlCount.textContent = downloads;

  });
}


// Education and Experiences Table

const experience = [
  { role: 'Cashier', company: 'Safeway', start: '2025-05', end: 'Present' },

];

const education = [
  { school: 'Northern Arizona University', program: 'Cybersecurity', start: '2024', end: '2028' },
  
];

function tableHTML(columns, rows) {
  const thead = `<thead><tr>${columns.map(c => `<th>${c.label}</th>`).join('')}</tr></thead>`;
  const tbody = `<tbody>${
    rows.map(r => `<tr>${columns.map(c => `<td>${r[c.key] ?? ''}</td>`).join('')}</tr>`).join('')
  }</tbody>`;
  return `<table class="table table-striped table-bordered">${thead}${tbody}</table>`;
}


document.getElementById('expWrap').innerHTML = tableHTML(
  [
    { label: 'Role',    key: 'role'    },
    { label: 'Company', key: 'company' },
    { label: 'Start',   key: 'start'   },
    { label: 'End',     key: 'end'     },
  ],
  experience
);


document.getElementById('eduWrap').innerHTML = tableHTML(
  [
    { label: 'School',  key: 'school'  },
    { label: 'Program', key: 'program' },
    { label: 'Start',   key: 'start'   },
    { label: 'End',     key: 'end'     },
  ],
  education
);




