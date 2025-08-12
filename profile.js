function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active-section');
    });

    const menuItems = document.querySelectorAll('.profile-menu .menu-item');
    menuItems.forEach(item => {
        item.classList.remove('active');
    });

    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active-section');
    }

    const selectedMenuItem = document.querySelector(`.profile-menu .menu-item[onclick="showSection('${sectionId}')"]`);
    if (selectedMenuItem) {
        selectedMenuItem.classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const firstMenuItem = document.querySelector('.profile-menu .menu-item');
    if (firstMenuItem) {
        firstMenuItem.click();
    }
});
function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active-section');
    });

    const menuItems = document.querySelectorAll('.profile-menu .menu-item');
    menuItems.forEach(item => {
        item.classList.remove('active');
    });

    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active-section');
    }

    const selectedMenuItem = document.querySelector(`.profile-menu .menu-item`);
    if (selectedMenuItem && sectionId === 'profile-info') {
        selectedMenuItem.classList.add('active');
    }
}

function showEditForm() {
    const editForm = document.getElementById('edit-profile-form');
    const profileDetails = document.querySelector('#profile-info .profile-details');
    if (editForm.style.display === 'none') {
        editForm.style.display = 'block';
        if (profileDetails) {
            profileDetails.classList.add('editing');
        }
    } else {
        editForm.style.display = 'none';
        if (profileDetails) {
            profileDetails.classList.remove('editing');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const firstMenuItem = document.querySelector('.profile-menu .menu-item');
    if (firstMenuItem) {
        firstMenuItem.click();
    }
});