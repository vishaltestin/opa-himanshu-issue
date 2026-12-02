export function resetGoogleTranslate() {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + window.location.hostname;

    document.documentElement.removeAttribute('class');
    document.body.style.top = '';

    const gtFrame = document.getElementById(':1.container');
    gtFrame?.parentNode?.removeChild(gtFrame);

    const select = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
    if (select) {
        select.value = 'en';
        select.dispatchEvent(new Event('change'));
    }
}