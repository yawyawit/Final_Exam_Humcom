
const sampleItems = [];

const STORAGE_KEY = "findmeReports";

function getReports() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveReports(reports) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
}

function getAllItems() {
    return [...getReports(), ...sampleItems];
}

const reportForm = document.getElementById("reportForm");

if (reportForm) {
    const dateField = document.getElementById("date");

    function setToday() {
        const today = new Date();
        dateField.value = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().slice(0, 10);
    }

    if (dateField && !dateField.value) {
        setToday();
    }

    reportForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const data = new FormData(reportForm);

        const report = {
            id: "report-" + Date.now(),
            type: data.get("type"),
            itemName: data.get("itemName").trim(),
            description: data.get("description").trim(),
            location: data.get("location").trim(),
            date: data.get("date"),
            studentName: data.get("studentName").trim(),
            proofPhoto: null
        };

        const proofFile = document.getElementById("proofPhoto")?.files?.[0];

        if (proofFile) {
            if (!proofFile.type.startsWith("image/")) {
                alert("Please choose an image file for photo proof.");
                return;
            }

            if (proofFile.size > 5 * 1024 * 1024) {
                alert("Please choose an image smaller than 5 MB.");
                return;
            }

            const reader = new FileReader();

            reader.onload = function () {
                report.proofPhoto = reader.result;
                finishReportSubmission(report, reportForm, dateField);
            };

            reader.onerror = function () {
                alert("The photo could not be uploaded. Please try again.");
            };

            reader.readAsDataURL(proofFile);
            return;
        }

        finishReportSubmission(report, reportForm, dateField);
    });

    function finishReportSubmission(report, form, dateField) {
        const reports = getReports();
        reports.unshift(report);
        saveReports(reports);

        addNotification(report);

        const message = document.getElementById("formMessage");

        if (message) {
            message.textContent = "Report submitted successfully!";
        }

        form.reset();

        if (dateField) {
            setToday();
        }
    }
}

/* NOTIFICATIONS */

const NOTIFICATION_KEY = "findmeNotifications";

function getNotifications() {
    try {
        return JSON.parse(localStorage.getItem(NOTIFICATION_KEY)) || [];
    } catch {
        return [];
    }
}

function saveNotifications(notifications) {
    localStorage.setItem(NOTIFICATION_KEY, JSON.stringify(notifications));
}

function addNotification(report) {
    const notifications = getNotifications();

    notifications.unshift({
        id: "notice-" + Date.now(),
        title: report.type + " item reported",
        message: report.itemName + " — " + report.location,
        date: new Date().toLocaleString(),
        read: false
    });

    saveNotifications(notifications);
}

function renderNotifications() {
    const list = document.getElementById("notificationList");
    const count = document.getElementById("notificationCount");

    if (!list || !count) return;

    const notifications = getNotifications();
    const unread = notifications.filter(n => !n.read).length;

    count.textContent = unread;
    list.innerHTML = "";

    if (!notifications.length) {
        const empty = document.createElement("p");
        empty.className = "notification-empty";
        empty.textContent = "No notifications yet.";
        list.append(empty);
        return;
    }

    notifications.forEach(notification => {
        const item = document.createElement("article");

        item.className = "notification-item" +
            (notification.read ? "" : " unread");

        const heading = document.createElement("strong");
        heading.textContent = notification.title;

        const message = document.createElement("p");
        message.textContent =
            notification.message + " • " + notification.date;

        item.append(heading, message);
        list.append(item);
    });
}

const notificationButton = document.getElementById("notificationButton");
const notificationPanel = document.getElementById("notificationPanel");

notificationButton?.addEventListener("click", () => {
    if (notificationPanel) {
        notificationPanel.hidden = !notificationPanel.hidden;
        renderNotifications();
    }
});

document.getElementById("closeNotifications")?.addEventListener("click", () => {
    if (notificationPanel) {
        notificationPanel.hidden = true;
    }
});

document.getElementById("markNotificationsRead")?.addEventListener("click", () => {
    const notifications = getNotifications().map(n => ({
        ...n,
        read: true
    }));

    saveNotifications(notifications);
    renderNotifications();
});

renderNotifications();

/* LOST AND FOUND ITEMS */

const itemsContainer = document.getElementById("itemsContainer");

if (itemsContainer) {
    const searchField = document.getElementById("searchItems");
    const filterField = document.getElementById("filterType");
    const emptyMessage = document.getElementById("emptyMessage");

    function renderItems() {
        const query = (searchField?.value || "").trim().toLowerCase();
        const type = filterField?.value || "All";

        const filtered = getAllItems().filter(item =>
            (type === "All" || item.type === type) &&
            `${item.itemName} ${item.location} ${item.description}`
                .toLowerCase()
                .includes(query)
        );

        itemsContainer.innerHTML = "";

        filtered.forEach(item => {
            const card = document.createElement("article");
            card.className = "card";

            const title = document.createElement("h3");
            title.textContent = item.itemName;

            const badge = document.createElement("span");

            badge.className = "status " +
                (item.type === "Lost" ? "status-lost" : "status-found");

            badge.textContent = item.type + " Item";

            const location = document.createElement("p");

            location.textContent =
                (item.type === "Lost" ? "Last seen at: " : "Found at: ") +
                item.location;

            const date = document.createElement("p");
            date.textContent = "Date: " + item.date;

            const viewButton = document.createElement("button");
            viewButton.type = "button";
            viewButton.textContent = "View Details";

            viewButton.addEventListener("click", () => {
                showItemDetails(item);
            });

            card.append(badge, title, location, date, viewButton);

            if (item.id.startsWith("report-")) {
                const deleteButton = document.createElement("button");

                deleteButton.type = "button";
                deleteButton.textContent = "Delete Report";
                deleteButton.className = "delete-button";

                deleteButton.addEventListener("click", () => {
                    deleteReport(item.id);
                });

                card.append(deleteButton);
            }

            itemsContainer.append(card);
        });

        if (emptyMessage) {
            emptyMessage.hidden = filtered.length !== 0;
        }
    }

    function showItemDetails(item) {
        const overlay = document.createElement("div");
        overlay.className = "details-overlay";

        const modal = document.createElement("div");
        modal.className = "details-modal";

        const heading = document.createElement("h2");
        heading.textContent = "Item Details";

        const details = [
            ["Item", item.itemName],
            ["Type", item.type],
            ["Description", item.description],
            ["Location", item.location],
            ["Date", item.date],
            ["Reported by", item.studentName]
        ];

        const info = document.createElement("div");
        info.className = "details-info";

        details.forEach(([label, value]) => {
            const row = document.createElement("p");

            const strong = document.createElement("strong");
            strong.textContent = label + ": ";

            const text = document.createElement("span");
            text.textContent = value;

            row.append(strong, text);
            info.append(row);
        });

        if (item.proofPhoto) {
            const proof = document.createElement("img");

            proof.src = item.proofPhoto;
            proof.alt = "Uploaded photo proof for " + item.itemName;
            proof.className = "proof-preview";

            info.append(proof);
        }

        const closeButton = document.createElement("button");
        closeButton.textContent = "Close";
        closeButton.className = "details-close";

        function closeModal() {
            overlay.remove();
        }

        closeButton.addEventListener("click", closeModal);

        overlay.addEventListener("click", function (event) {
            if (event.target === overlay) {
                closeModal();
            }
        });

        modal.append(heading, info, closeButton);
        overlay.append(modal);

        document.body.append(overlay);
    }

    function deleteReport(id) {
        const confirmed = confirm(
            "Are you sure you want to delete this report?"
        );

        if (!confirmed) {
            return;
        }

        const reports = getReports().filter(report => report.id !== id);

        saveReports(reports);
        renderItems();
    }

    searchField?.addEventListener("input", renderItems);
    filterField?.addEventListener("change", renderItems);

    renderItems();
}

/* PAST ITEMS GALLERY */

const galleryContainer = document.getElementById("galleryContainer");
const galleryEmpty = document.getElementById("galleryEmpty");

if (galleryContainer) {

    function renderGallery() {
        const reports = getReports();

        const galleryItems = reports.filter(item =>
            item.proofPhoto &&
            item.proofPhoto.startsWith("data:image/")
        );

        // Keep the five original sample photos
        // Remove only previously generated uploaded cards
        galleryContainer
            .querySelectorAll(".gallery-uploaded-card")
            .forEach(card => card.remove());

        // Keep the empty message hidden because sample photos exist
        if (galleryEmpty) {
            galleryEmpty.hidden = true;
        }

        // Add uploaded photos below the sample photos
        galleryItems.forEach(item => {
            const card = document.createElement("article");

            card.className = "gallery-card gallery-uploaded-card";

            const image = document.createElement("img");
            image.src = item.proofPhoto;
            image.alt = item.itemName;
            image.className = "gallery-uploaded-image";

            const title = document.createElement("h3");
            title.textContent = item.itemName;

            const description = document.createElement("p");
            description.textContent = item.description;

            const status = document.createElement("span");

            status.className = "status " +
                (item.type === "Lost"
                    ? "status-lost"
                    : "status-found");

            status.textContent = item.type + " Item";

            const location = document.createElement("p");

            location.textContent =
                (item.type === "Lost" ? "Last seen at: " : "Found at: ") +
                item.location;

            const date = document.createElement("p");
            date.textContent = "Date: " + item.date;

            card.append(
                image,
                status,
                title,
                description,
                location,
                date
            );

            galleryContainer.appendChild(card);
        });
    }

    // Load gallery when the page opens
    renderGallery();

    // Update gallery when another page submits a report
    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY) {
            renderGallery();
        }
    });
}
