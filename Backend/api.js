import { getEnvironment } from "./config";

export async function login(env) {
    const response = await fetch(`https://${env.domain}/api/v2/auth/testLogin`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            UserType: 2,
            UserName: "{{setting.username}}",
            Password: env.password,
        }),
    });

    if (!response.ok) {
        const errorText = await response.text().catch(() => response.statusText);
        throw new Error(`Login failed: ${response.status} ${response.statusText}. ${errorText}`);
    }

    const responseData = await response.json();
    
    if (!responseData || !responseData.jwt) {
        throw new Error("Login response missing JWT token");
    }

    return responseData.jwt;
}

export async function fetchRefund(token, env, referenceId) {
    const response = await fetch(
        `https://${env.domain}/api/v1/Payments/RefundByReferenceId/${referenceId}`,
        {
            method: "GET",
            headers: {
                Authorization: token,
            },
        }
    );

    if (!response.ok) {
        const errorText = await response.text().catch(() => response.statusText);
        throw new Error(`Failed to fetch refund: ${response.status} ${response.statusText}. ${errorText}`);
    }

    const responseData = await response.json();

    if (!responseData || !responseData.payload) {
        throw new Error("Refund response missing payload");
    }

    const { payload } = responseData;

    if (payload.policyRefundComplete) {
        throw new Error(`There was already action taken on this refund`);
    }

    return payload;
}

export async function approveRefund(token, env, referenceId, user, refund) {
    const payload = {
        referenceId: String(referenceId),
        user: user.email,
        metaData: JSON.stringify({ hubspot_user_id: user.id }),
        ApprovedOrDenied: "Approved",
        payee: {
            Name: refund.refund_PayeeName,
            Address1: refund.refund_PayeeAddress1,
            Address2: refund.refund_PayeeAddress2,
            City: refund.refund_PayeeCity,
            State: refund.refund_PayeeState,
            Zip: refund.refund_PayeeZip,
        },
    };

    const response = await fetch(
        `https://${env.domain}/api/v1/Payments/RefundByReferenceId`,
        {
            method: "PUT",
            headers: {
                Authorization: token,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );

    if (!response.ok) {
        const errorText = await response.text().catch(() => response.statusText);
        throw new Error(`Failed to approve refund: ${response.status} ${response.statusText}. ${errorText}`);
    }

    return response.json();
}

export async function denyRefund(token, env, referenceId, user, refund) {
    const payload = {
        referenceId: String(referenceId),
        user: user.email,
        metaData: JSON.stringify({ hubspot_user_id: user.id }),
        ApprovedOrDenied: "Denied",
        payee: {
            Name: refund.refund_PayeeName,
            Address1: refund.refund_PayeeAddress1,
            Address2: refund.refund_PayeeAddress2,
            City: refund.refund_PayeeCity,
            State: refund.refund_PayeeState,
            Zip: refund.refund_PayeeZip,
        },
    };

    const response = await fetch(
        `https://${env.domain}/api/v1/Payments/RefundByReferenceId`,
        {
            method: "PUT",
            headers: {
                Authorization: token,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        }
    );

    if (!response.ok) {
        const errorText = await response.text().catch(() => response.statusText);
        throw new Error(`Failed to deny refund: ${response.status} ${response.statusText}. ${errorText}`);
    }

    return response.json();
}
