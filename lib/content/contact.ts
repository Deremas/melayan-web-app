export type PublicContactDetails = {
  company: string;
  address?: string;
  phones?: Array<{ label: string; value: string }>;
  email?: string;
  website?: string;
  contacts?: Array<{
    name: string;
    phones?: Array<{ label: string; value: string }>;
    email?: string;
  }>;
};

/** Inbox for contact, quote, agent, and corporate form submissions. */
export const enquiryInboxEmail = "contact@melayanmanufacturing.com";

export const publicContactDetails: PublicContactDetails[] = [
  {
    company: "Melayan Manufacturing PLC",
    address: "Sebeta, Oromia, Ethiopia - P.O. Box 4055",
    email: enquiryInboxEmail,
    phones: [
      { label: "Telephone", value: "+251 11 366 2099" },
      { label: "Mobile", value: "+251 96 567 575" },
    ],
    contacts: [
      {
        name: "Ayub",
        phones: [
          { label: "Mobile", value: "+251 91 151 3620" },
          { label: "Mobile", value: "+251 91 121 7724" },
        ],
        email: "Ayubgwg@gmail.com",
      },
    ],
  },
];
