const testEmail = (value) => {
  const emailPattent = /^[a-z0-9]+@[a-z]+\.[a-z]{2,3}$/g;
  return emailPattent.test(value);
};

const testPhoneNumber = (value) => {
  const phonenumber = /((0?9)|(\+?989))\d{9}/g;
  return phonenumber.test(value);
};

export default {
  testEmail,
  testPhoneNumber,
};
