// Helper functions for button actions across components
export const showAlert = (message: string) => {
  alert(message);
};

export const showSuccess = (message: string) => {
  alert(`✅ ${message}`);
};

export const showInfo = (message: string) => {
  alert(`ℹ️ ${message}`);
};

export const downloadFile = (filename: string) => {
  showSuccess(`Downloading ${filename}...`);
};

export const openLink = (url: string) => {
  showInfo(`Opening ${url}...`);
};

export const sendMessage = (recipient: string) => {
  showSuccess(`Message sent to ${recipient}`);
};

export const bookSession = (title: string) => {
  showSuccess(`Booking session: ${title}`);
};

export const applyForScholarship = (title: string) => {
  showSuccess(`Applying for ${title}. Application form will open.`);
};

export const joinGroup = (groupName: string) => {
  showSuccess(`Joined ${groupName}!`);
};

export const leaveGroup = (groupName: string) => {
  showInfo(`Left ${groupName}.`);
};
