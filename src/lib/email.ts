import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_lfy69vd";
const TEMPLATE_ID = "template_lsq2fpd";
const PUBLIC_KEY = "_gou7K9fSLK-5td8t";

export interface ContactPayload {
  username: string;
  useremail: string;
  message: string;
}

export const sendContactForm = async (payload: ContactPayload): Promise<void> => {
  await emailjs.send(SERVICE_ID, TEMPLATE_ID, { ...payload }, { publicKey: PUBLIC_KEY });
};
