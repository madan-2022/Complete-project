import { t } from 'i18next';
import * as yup from 'yup';

const MakeTwoDigit = (ID: number) => {
  return String(ID).padStart(2, '0');
};

const IsIDValid = (id: string): boolean => {
  // Check if it's a 10-digit number starting with 0, 1, or 2
  const regex = /^[0-2]\d{9}$/;
  if (!regex.test(id)) return false;

  // If ID starts with '1', accept it without Luhn check (even if 1111111111)
  if (id.startsWith('1') || id.startsWith('2')) return true;

  // Otherwise, enforce Luhn validation (for IDs starting with 0 or 2)
  return isValidLuhn(id);
};

/**
 * Validate 10-digit Saudi ID using the Luhn algorithm
 */
const isValidLuhn = (id: string): boolean => {
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    let digit = parseInt(id[i], 10);
    if ((i + 1) % 2 !== 0) {
      // odd index (1-based), multiply by 2
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }

  return sum % 10 === 0;
};

// const IsIDValid = (IDNumber: string): boolean => {
//   if (
//     IDNumber.length === 10 &&
//     /^\d{10}$/.test(IDNumber) &&
//     (IDNumber.charAt(0) === '1' || IDNumber.charAt(0) === '2')
//   ) {
//     return true;
//   }
// };

const isValidateIBAN = (iBanNumber: string): boolean => {
  const IBANNumber = 'SA' + iBanNumber;
  const result = validate_saudi_iban(IBANNumber);
  let IsValid;
  if (result == 0) {
    IsValid = true;
  } else {
    IsValid = false;
  }
  return IsValid;
};
//////////////////////////////////////////////////////////////////////////////
//
// SAMA SARIE SYSTEM
//
// Module: saudi_iban.js
//
// Synopsis:
// This is a simplified, Saudi-specific version of the generic IBAN
// checking script published by UN/CEFACT on www.tbg5-finance.org
//
// Author:        S Ainsworth
//
// Created:       13-Jan-2008
//
// Revision History:
//
// 0.1   13-Jan-2008   First version
//
//////////////////////////////////////////////////////////////////////////////
// Arrays for converting letters to digits
const letter = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
];
const digits = [
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
  '31',
  '32',
  '33',
  '34',
  '35',
];
// Saudi-specific IBAN parameters
const sa_ilen = 24; // IBAN length
const sa_ctry = 'SA'; // Country code
const sa_bban = /\d{2}[A-Za-z0-9]{18}/; // BBAN structure
// Validate a Saudi IBAN
function validate_saudi_iban(iban: string) {
  // IBAN must consist entirely of characters a-z, A-Z, 0-9
  const pattern = /\W|_/;
  if (pattern.test(iban)) {
    //alert("IBAN contains illegal characters");
    return -1;
  }

  // First four characters must be letter-letter-digit-digit
  const pattern1 = /^\D\D\d\d.+/;
  if (pattern1.test(iban) == false) {
    //alert("Invalid IBAN structure");
    return -2;
  }
  // Check digits cannot be 00, 01 or 99
  const pattern3 = /^\D\D00.+|^\D\D01.+|^\D\D99.+/;
  if (pattern3.test(iban)) {
    //alert("Invalid IBAN check digits");
    return -3;
  }

  // Validate country code
  const ctry = iban.substr(0, 2);
  if (ctry != sa_ctry) {
    //alert("Invalid country code - Saudi IBANs must begin with '" + sa_ctry + "'");
    return -4;
  }

  // Validate length
  if (iban.length - sa_ilen != 0) {
    //alert("Invalid length - Saudi IBANs must be " + sa_ilen + " characters long");
    return -5;
  }

  // Validate BBAN structure
  const pattern4 = sa_bban;
  if (pattern4.test(iban.substr(4, sa_ilen - 4)) == false) {
    //alert("Invalid IBAN structure");
    return -6;
  }
  // Convert to upper case
  iban = iban.toUpperCase();
  // Move country and check digits to the end
  iban = iban.substr(4, sa_ilen - 4) + iban.substr(0, 4);
  // Replace letters with digits
  for (let i = 0; i <= 25; i++) {
    while (iban.search(letter[i]) != -1) {
      iban = iban.replace(letter[i], digits[i]);
    }
  }

  // Calculate modulo 97 remainder
  const coss = Math.ceil(iban.length / 7);
  let rmndr = '';
  for (let i = 1; i <= coss; i++) {
    rmndr = String(parseFloat(rmndr + iban.substr((i - 1) * 7, 7)) % 97);
  }

  // Remainder must be 1
  if (rmndr != '1') {
    //alert("Incorrect IBAN check digits");
    return -7;
  }
  // IBAN is valid
  //alert("The IBAN seems to be valid");
  return 0;
}

export const idNumberValidation = (t: Function) =>
  // yup
  //   .string()
  //   .typeError(t('validation.mustBeNumber'))
  //   .required(t('validation.idNumberValidation'))
  //   .test('is-valid-ID', t('validation.validID'), value => IsIDValid(value))
  yup
    .string()
    .typeError(t('validation.mustBeNumber'))
    .required(t('validation.idNumberValidation'))
    .test(
      'is-valid-ID',
      t('validation.validID'),
      value => IsIDValid(value), // Your custom ID validation function
    )
    .test(
      'no-special-characters',
      t('validation.nospecialchar'), // Custom message for no special characters
      value => /^[0-9]*$/.test(value), // Regex to allow only digits (0-9)
    );
export const emailValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.emailReqText')) // Ensures the field is not empty
    .matches(
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Regex for general email format
      t('validation.emailValidation'), // Error message for invalid email format
    )
    .matches(
      /^(?!.*\.\.).*$/, // No consecutive dots
      t('validation.noConsecutiveDots'),
    )
    .matches(
      /^[^,]*$/, // No commas allowed
      t('validation.noCommas'), // Error message for commas
    )
    .matches(
      /^[a-zA-Z0-9@.]*$/, // Only allow letters, numbers, @, and .
      t('validation.noSpecialCharacters'), // Error message for special characters
    )
    .matches(
      /^[^\d]/, // Ensure email doesn't start with a number
      t('validation.noNumberStart'),
    );

export const phoneValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.phoneReqText'))
    .matches(/^5[0-9]+$/, t('validation.MobileNumberInvalid'));

export const passwordValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.passwordReqText'))
    .test(
      'no-spaces',
      t('validation.SpacesNotAllowedpassword'),
      (value) => !/\s/.test(value || '')
    )
    .min(8, t('validation.passwordValidation'))
    .max(16, t('validation.passwordshouldnotbecharacters'))
    .nullable();

export const newpasswordValidation = (t: Function) =>
  yup
    .string()
    .required(t('helo '))
    .test(
      'no-spaces',
      t('validation.SpacesNotAllowedpassword'),
      (value) => !/\s/.test(value || '')
    )
    .min(8, t('common-translation.passwordCharactersLong'))
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#@$!%*?&])[\S]{8,}$/,
      t('hii bhai')
    )
    .nullable();

export const rePasswordValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.Confirmpasswordrequired'))
    .test(
      'no-spaces',
      t('validation.SpacesNotAllowedpassword'),
      (value) => !/\s/.test(value || '')
    )
    .oneOf([yup.ref('newPassword'), ''], t('validation.Mustmatchwithpassword'));

export const monthlyNetIncomeValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.monthlyIncomeIsRequired'))
    .matches(/^[^-].*$/, t('validation.noNegativeNumbers')) // Ensures the value does not start with a negative sign
    .test(
      'maxValue',
      t('validation.valueMustNotExceedLimit'),
      value => !value || parseInt(value.replace(/,/g, ''), 10) <= 99999999,
    )
    .test(
      'positiveValue',
      t('validation.valueMustBeMoreThanZero'),
      value => !value || parseInt(value.replace(/,/g, ''), 10) > 0,
    )
    .test(
      'minValue',
      t('validation.minMonthlyIncome'),
      value => !value || parseInt(value.replace(/,/g, ''), 10) >= 3000, // Ensure value is >= 3000
    );

export const promoCode = (t: Function) => yup.string().optional();
export const dateofDepartureValidation = (t: Function) =>
  yup.string().required(t('validation.DateofDepartureIsRequired'));

export const dateofReturnValidation = (t: Function) =>
  yup.string().required(t('validation.DateofReturnIsRequired'));

export const travellingCountryValidation = (t: Function) =>
  yup.string().required(t('validation.travellingCountryIsRequired'));

export const guarantorNationalIDValidation = (t: Function) =>
  yup.string().required(t('validation.GuarantorNationalIDIsRequired'));

// export const dateofBirthValidation = (t: Function) =>
//   yup.string().required(t('validation.DateofBirthIsRequired'));
export const promoCodeValidation = (t: Function) => yup.string().optional();

export const numberOfDependentsValidation = (t: Function) =>
  yup.string().required(t('validation.numberDependentsIsRequired'));

export const firstNameValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.firstNameRequried'))
    .matches(/^[A-Za-z\s]+$/, t('validation.firstNameStartsWithLetter'));

export const lastNameValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.lastNameRequried'))
    .matches(/^[A-Za-z\s]+$/, t('validation.lastNameStartsWithLetter'));

export const genderValidation = (t: Function) =>
  yup.string().required(t('validation.genderisrequired'));

export const cityValidation = (t: Function) =>
  yup.string().required(t('validation.cityisrequired'));

export const levelOfEducationValidation = (t: Function) =>
  yup.string().required(t('validation.educationIsRequired'));

export const driverLicenseValidation = (t: Function) =>
  yup.string().required(t('validation.driversLicenseIsRequired'));

export const licenseTypeValidation = (t: Function) =>
  yup.string().required(t('validation.licenseTypeIsRequired'));

export const relationWithGuestValidation = (t: Function) =>
  yup.string().required(t('validation.relationWithGuestIsRequired'));

export const AuthorizationDurationValidation = (t: Function) =>
  yup.string().required(t('validation.authorizationDurationtIsRequired'));

export const idExpirationDateValidation = (t: Function) =>
  yup.string().required(t('validation.IDExpirationDateIsRequired'));
export const licenseYearValidation = (t: Function) =>
  yup
    .string()
    .max(20, t('validation.licenseHeldForYearsMax'))
    .required(t('validation.licenseHeldForYearsIsRequired'));

export const isGuestGovtRelatedValidation = (t: Function) =>
  yup.string().required(t('validation.isGuestGovtRelated'));

export const govtRelatedFullNameValidation = (t: Function) =>
  yup.string().when('isGuestGovtRelated', (isGuestGovtRelated: any, schema) => {
    return isGuestGovtRelated === true
      ? schema.required(t('validation.fullNameIsRequired')).matches(
          /^[A-Za-z]/, // Ensure the first character is a letter (either lowercase or uppercase)
          t('Name Starts With Letter'),
        )
      : schema.nullable();
  });

export const govtRelatedDesignationValidation = (t: Function) =>
  yup.string().when('isGuestGovtRelated', (isGuestGovtRelated: any, schema) => {
    return isGuestGovtRelated === true
      ? schema.required(t('validation.designationIsRequired'))
      : schema.nullable();
  });

export const isGuestALJFSRelatedValidation = (t: Function) =>
  yup.string().required(t('validation.isGuestGovtRelated'));

export const employeeTypeValidation = (t: Function) =>
  yup.string().required(t('validation.employeeTypeRequired'));

export const occupationValidation = (t: Function) =>
  yup.string().required(t('validation.occupationRequired'));

export const employerNameValidation = (t: Function) =>
  yup.string().required(t('validation.employerName'));

export const joiningDateValidation = (t: Function) =>
  yup.string().required(t('validation.joiningDate'));

export const workCityValidation = (t: Function) =>
  yup.string().required(t('validation.workCityRequired'));

export const isGuestALJFSRelatedDesignationValidation = (t: Function) =>
  yup
    .string()
    .when('isGuestALJFSRelated', (isGuestALJFSRelated: any, schema) => {
      return isGuestALJFSRelated === true
        ? schema.required(t('validation.designationIsRequired'))
        : schema.nullable();
    });
export const licenseExpiryValidation = (t: Function) =>
  yup.string().required(t('validation.driExpiryDateIsRequired'));

export const buildingNumberValidation = (t: Function) =>
  yup.string().required(t('validation.buildingNumberisRequired'));

export const districtNumberValidation = (t: Function) =>
  yup.string().required(t('validation.districtNumberisrequired'));

export const postalCodeValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.postalCodeisRequired'))
    .matches(
      /^[0-9]{5}$/,
      t('validation.PostalCodeValidation'),
    )
    .notOneOf(
      [',', '.', '-', ' '],
      t("validation.PostalCode"),
    );

export const unitNumberValidation = (t: Function) =>
  yup.string().required(t('validation.unitNumberisRequired'));

export const houseTypeValidation = (t: Function) =>
  yup.string().required(t('validation.houseTypeisRequired'));

export const feedbackCategoryValidation = (t: Function) =>
  yup.string().required(t('validation.Feedbackcategoryrequried'));

export const branchValidation = (t: Function) =>
  yup.string().required(t('validation.Branchisrequried'));
export const mobileNumberValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.numberisrequired'))
    .matches(
      /^05(5|0|3|6|4|9|1|8|7)([0-9]{7})/,
      t('validation.phoneValidation'),
    );
export const departmentValidation = (t: Function, messageKey: string) =>
  yup.string().required(t(messageKey));
export const paymentInstructionValidation = (t: Function, messageKey: string) =>
  yup.string().required(t(messageKey));

export const validateIBAN = (t: Function) =>
  yup
    .string()
    .required(t('error-message.iBANNumberValidation'))
    .test('is-valid-ID', t('error-message.iBANNumberValidation'), value =>
      isValidateIBAN(value),
    );
// .max(2999999999, t("error-message.validID"));

export const reValidateIBAN = (t: Function) =>
  yup
    .string()
    .required(t('error-message.iBANNumberValidation'))
    .oneOf([yup.ref('iban'), ''], t('error-message.iBANNumberValidation'));

export const dateofBirthValidation = (t: Function) =>
  yup
    .string()
    .required(t('validation.DateofBirthIsRequired'))
    .test(
      'age-range',
      t('validation.ageMustBeBetween18And70'),
      function (value) {
        if (!value) return false;

        const birthDate = new Date(value);
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }

        return age >= 18 && age <= 70;
      },
    );
