const STATUS_DATA = {
  approved: {
    badgeClass: "badge-green",
    badgeLabel: "Approved",
    heading: "You passed this month\u2019s checks",
    meaning:
      "You met the SRD criteria for that month and a payment is scheduled. Approved means your payout is queued for the pay window, not necessarily already in your bank account.",
    cause:
      "Monthly verification passed against Home Affairs, bank, and other government checks.",
    steps: [
      "Confirm your bank account is open and registered in your own name.",
      "Check the current monthly payment window before going to an ATM or store.",
      "If your month stays Approved with no pay date, inspect the troubleshooting guide."
    ],
    primaryUrl: "https://srdstatuscheckza.co.za/srd-payment-dates/",
    primaryLabel: "Check 2026 SRD Payment Dates \u2192",
    secondaryUrl: "https://srdstatuscheckza.co.za/srd-approved-but-no-payment/",
    secondaryLabel: "Approved but no payment?"
  },
  pending: {
    badgeClass: "badge-amber",
    badgeLabel: "Pending",
    heading: "Your checks are still running",
    meaning:
      "SASSA is still cross-checking your details for that month against government and bank databases. Pending is normal and is not a rejection.",
    cause:
      "Monthly verification has not finished yet. Submitting a duplicate application will not speed it up.",
    steps: [
      "Wait roughly a week and check again on the official SC19 portal.",
      "Do not submit a second application while your status is Pending.",
      "Keep the cellphone number linked to your application active for OTPs or updates."
    ],
    primaryUrl: "https://srdstatuscheckza.co.za/srd-status-pending/",
    primaryLabel: "Why SRD Status Stays Pending \u2192",
    secondaryUrl: "https://srdstatuscheckza.co.za/srd-status-meanings-explained/",
    secondaryLabel: "All SRD status meanings"
  },
  declined: {
    badgeClass: "badge-red",
    badgeLabel: "Declined",
    heading: "You did not pass a check for that month",
    meaning:
      "A decline applies to one specific month only. Check the exact reason displayed next to Declined (for example: Alternative income source identified, UIF, or NSFAS).",
    cause:
      "System checks flagged income above the threshold or another active benefit/agency record for that month.",
    steps: [
      "Read the exact decline reason shown on your monthly status card.",
      "If the reason is incorrect (such as a one-off gift or outdated record), gather proof such as three months of bank statements.",
      "Lodge an appeal on the official DSD Independent Tribunal portal within the allowed appeal window."
    ],
    primaryUrl: "https://srdstatuscheckza.co.za/srd-appeal/",
    primaryLabel: "How to Appeal a Declined SRD Grant \u2192",
    secondaryUrl: "https://srdstatuscheckza.co.za/appeal-declined-srd-r350-r370/",
    secondaryLabel: "Common decline reasons explained"
  },
  referred: {
    badgeClass: "badge-blue",
    badgeLabel: "Referred",
    heading: "An extra check or manual review is required",
    meaning:
      "SASSA flagged your application for an additional check, often requiring biometric face verification or manual verification.",
    cause:
      "A system flag or detail mismatch triggered an identity/security review.",
    steps: [
      "Log in to the official SRD portal and check for any biometric/face verification prompt.",
      "Request the verification link if prompted and complete it carefully in good lighting.",
      "Wait for the review to complete rather than creating a new application."
    ],
    primaryUrl: "https://srdstatuscheckza.co.za/srd-identity-verification-failed/",
    primaryLabel: "Fix Referred & Verification Issues \u2192",
    secondaryUrl: "https://srdstatuscheckza.co.za/srd-status-meanings-explained/",
    secondaryLabel: "Full SRD status guide"
  },
  bank: {
    badgeClass: "badge-amber",
    badgeLabel: "Bank Details Pending",
    heading: "Bank verification failed or no usable account on file",
    meaning:
      "SASSA does not yet have a verified bank account in your name, so even an eligible month cannot be paid until verification succeeds.",
    cause:
      "Incorrect account number, closed account, or an account not registered under your exact ID/name.",
    steps: [
      "Use an active South African bank account registered in your own name and ID number.",
      "Update your banking details via the official SASSA banking link sent by SMS.",
      "Wait for bank verification to clear before expecting a pay date."
    ],
    primaryUrl: "https://srdstatuscheckza.co.za/change-sassa-banking-details/",
    primaryLabel: "How to Update SASSA Banking Details \u2192",
    secondaryUrl: "https://srdstatuscheckza.co.za/srd-bank-verification-failed/",
    secondaryLabel: "Bank verification failed fixes"
  },
  identity: {
    badgeClass: "badge-red",
    badgeLabel: "Identity Verification Failed",
    heading: "Your details did not match Home Affairs records",
    meaning:
      "The ID number, name, or surname on your application did not match Department of Home Affairs records.",
    cause:
      "Typing errors, spelling differences, or a pending biometric verification check.",
    steps: [
      "Double-check the spelling of your names and your 13-digit ID number.",
      "Request and complete the official verification link if available.",
      "Contact SASSA on 0800 60 10 11 or visit an office if Home Affairs records need correction."
    ],
    primaryUrl: "https://srdstatuscheckza.co.za/srd-identity-verification-failed/",
    primaryLabel: "Fix Identity Verification Failed \u2192",
    secondaryUrl: "https://srdstatuscheckza.co.za/sassa-contact-numbers/",
    secondaryLabel: "SASSA helpline & offices"
  },
  notfound: {
    badgeClass: "badge-gray",
    badgeLabel: "Failed / No Record Found",
    heading: "The portal could not find an active application",
    meaning:
      "Either the ID/phone combination entered does not match your application, or there is no active application on file.",
    cause:
      "Wrong cellphone number entered, number changed since applying, or a previously cancelled application.",
    steps: [
      "Re-enter your 13-digit ID number and the exact phone number used when you applied.",
      "If you lost access to your old number, follow the official phone number update steps.",
      "Only reapply if you previously cancelled or confirmed no active application exists."
    ],
    primaryUrl: "https://srdstatuscheckza.co.za/sassa-status-check-failed/",
    primaryLabel: "Fix Status Check Failed / No Record \u2192",
    secondaryUrl: "https://srdstatuscheckza.co.za/change-srd-phone-number/",
    secondaryLabel: "Change SRD phone number"
  }
};

function renderStatus(key) {
  const item = STATUS_DATA[key];
  const output = document.getElementById("decoder-output");
  if (!item || !output) return;

  const stepsMarkup = item.steps.map((step) => `<li>${step}</li>`).join("");

  output.innerHTML = `
    <div class="decoder-header">
      <span class="badge ${item.badgeClass}">${item.badgeLabel}</span>
      <h3>${item.heading}</h3>
    </div>
    <p><strong>What it means:</strong> ${item.meaning}</p>
    <p><strong>Usual cause:</strong> ${item.cause}</p>
    <div class="next-steps">
      <h4>What to do next</h4>
      <ol>${stepsMarkup}</ol>
    </div>
    <div class="decoder-links">
      <a class="btn btn-primary" href="${item.primaryUrl}" rel="noopener">${item.primaryLabel}</a>
      <a class="link-inline" href="${item.secondaryUrl}" rel="noopener">${item.secondaryLabel}</a>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".status-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderStatus(btn.dataset.status);
    });
  });

  const checkboxes = document.querySelectorAll('#safety-checklist input[type="checkbox"]');
  const statusEl = document.getElementById("checklist-status");
  if (checkboxes.length && statusEl) {
    const updateCount = () => {
      const checked = Array.from(checkboxes).filter((box) => box.checked).length;
      statusEl.textContent =
        checked === checkboxes.length
          ? `${checked} of ${checkboxes.length} checks confirmed \u2014 you're ready to check safely.`
          : `${checked} of ${checkboxes.length} checks confirmed.`;
    };
    checkboxes.forEach((box) => box.addEventListener("change", updateCount));
  }
});
