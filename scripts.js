const contact = {
    formspreeId: 'mdegrnlp',
    captchaMissing: 'Please tick “I’m not a robot” first.',
    captchaFailed: 'The spam check could not load, so the form can’t send right now.',
    sentNote: 'Thanks! Your message was sent. I’ll get back to you by email.',
    errorNote: 'Sorry, your message could not be sent. Please try again later or email me directly.',
};

const form = document.getElementById('contact-form');
const status = document.getElementById('contact-status');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (typeof grecaptcha === 'undefined') {
        status.textContent = contact.captchaFailed;
        return;
    }
    if (!grecaptcha.getResponse()) {
        status.textContent = contact.captchaMissing;
        return;
    }

    const button = form.querySelector('button');
    button.disabled = true;

    try {
        const response = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
            method: 'POST',
            body: new FormData(form),
            headers: {Accept: 'application/json'},
        });
        if (!response.ok) throw new Error(response.statusText);
        form.reset();
        status.textContent = contact.sentNote;
    } catch {
        status.textContent = contact.errorNote;
    } finally {
        grecaptcha.reset();
        button.disabled = false;
    }
});
