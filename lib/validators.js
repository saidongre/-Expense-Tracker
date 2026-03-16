export function validateTransaction(data) {
  const errors = {};

  if (!data.type || !['income', 'expense'].includes(data.type)) {
    errors.type = 'Type must be income or expense';
  }

  if (!data.category || data.category.trim() === '') {
    errors.category = 'Category is required';
  }

  if (!data.amount || isNaN(data.amount) || parseFloat(data.amount) <= 0) {
    errors.amount = 'Amount must be greater than 0';
  }

  if (!data.date) {
    errors.date = 'Date is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function validateCategory(data) {
  const errors = {};

  if (!data.name || data.name.trim() === '') {
    errors.name = 'Category name is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
