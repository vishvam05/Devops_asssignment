const filter = document.getElementById("status-filter");
const rows = document.querySelectorAll("#service-table tr");
const emptyMessage = document.getElementById("empty-message");

filter.addEventListener("change", () => {

let visibleCount = 0;

rows.forEach(row => {

const status = row.dataset.status;

if (
filter.value === "all" ||
status === filter.value
) {
row.style.display = "";
visibleCount++;
}
else {
row.style.display = "none";
}

});

if (visibleCount === 0) {
emptyMessage.textContent =
"No services match this status.";
}
else {
emptyMessage.textContent = "";
}

});


document
.getElementById("incident-form")
.addEventListener("submit", function(e){

e.preventDefault();

const service =
document.getElementById("service");

const summary =
document.getElementById("summary");

const serviceError =
document.getElementById("service-error");

const summaryError =
document.getElementById("summary-error");

const success =
document.getElementById("success-message");

serviceError.textContent = "";
summaryError.textContent = "";
success.textContent = "";

let valid = true;

if(service.value === ""){
serviceError.textContent =
"Please select a service.";
valid = false;
}

const text = summary.value.trim();

if(
text.length < 10 ||
text.length > 120
){
summaryError.textContent =
"Summary must be 10-120 characters.";
valid = false;
}

if(valid){
success.textContent =
`Demo report accepted for ${service.value}`;
}
});