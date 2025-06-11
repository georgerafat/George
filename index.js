// التحقق من حالة تسجيل الدخول
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    const currentPath = window.location.pathname;

    // إذا كنا في الصفحة الرئيسية ولم يكن المستخدم مسجل دخوله
    if (currentPath.includes('index.html') && !currentUser) {
        window.location.replace('login.html');
        return false;
    }

    // إذا كنا في صفحة تسجيل الدخول وكان المستخدم مسجل دخوله
    if (currentPath.includes('login.html') && currentUser) {
        window.location.replace('index.html');
        return false;
    }

    return true;
}

// تنفيذ التحقق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', checkAuth);

// تنفيذ التحقق عند تغيير الصفحة
window.addEventListener('popstate', checkAuth);

// دالة تسجيل الخروج
function logout() {
    localStorage.removeItem('currentUser');
    window.location.replace('login.html');
}