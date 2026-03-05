export function initRouter(onRouteChange) {
    function handleRoute() {
        const hash = window.location.hash || '#/';
        const route = hash.slice(1);
        onRouteChange(route);
    }

    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    return {
        navigate(path) {
            window.location.hash = path;
        },
        destroy() {
            window.removeEventListener('hashchange', handleRoute);
        },
    };
}

export function parseRoute(route) {
    if (route === '/' || route === '') {
        return { page: 'landing' };
    }
    if (route === '/dashboard') {
        return { page: 'dashboard' };
    }
    const weekMatch = route.match(/^\/week\/(\d+)$/);
    if (weekMatch) {
        return { page: 'lesson', week: parseInt(weekMatch[1], 10) };
    }
    return { page: 'landing' };
}
