export const APP_TEXT = {
  app: {
    title: 'LOGO/TITLE',
  },
  navigation: {
    resources: 'Resources',
    bookings: 'My Bookings',
  },
  common: {
    loading: 'Loading...',
    empty: 'No content found.',
    error: 'Something went wrong.',
    noSelection: 'Select an item to view details.',
  },
  filters: {
    all: 'All',
  },
  resources: {
    title: 'Resources',
    filters: {
      resourceType: 'Resource Type',
      searchName: 'Search on name',
      searchLocation: 'Search on location',
      active: 'Active',
      inactive: 'Inactive',
    },
    actions: {
      createResource: 'Create Resource',
      cancelCreate: 'Cancel',
      makeBooking: 'Make a Booking',
      viewBookings: 'View Bookings',
      editResource: 'Edit Resource',
      submitBooking: 'Submit Booking',
      cancelBooking: 'Cancel Booking',
      saveResource: 'Save',
      cancelEdit: 'Cancel',
    },
    edit: {
      successMessage: 'Resource updated successfully.',
      errorMessage: 'Failed to update the resource. Please try again.',
      fields: {
        name: 'Name',
        description: 'Description',
        location: 'Location',
        id: 'ID',
        type: 'Type',
        status: 'Status',
      },
      status: {
        active: 'Active',
        inactive: 'Inactive',
      },
    },
    states: {
      loading: 'Loading resources...',
      empty: 'No resources found.',
      noSelection: 'Select a resource to view details.',
    },
    fields: {
      description: 'Booking description',
      type: 'Choose type',
      location: 'Insert location',
    },
  },
  bookings: {
    title: 'My Bookings',
    filters: {
      upcoming: 'Upcoming Bookings',
      previous: 'Previous Bookings',
    },
    actions: {
      createBooking: 'Create Booking',
      viewResource: 'View Resource',
      cancelBooking: 'Cancel Booking',
      confirmCancel: 'Are you sure?',
    },
    states: {
      loading: 'Loading bookings...',
      empty: 'No bookings found.',
      noSelection: 'Select a booking to view details.',
    },
    fields: {
      description: 'Booking description',
      period: 'Booking period',
    },
  },
  auth: {
    title: 'TITLE',
    profile: {
      logout: 'Logout',
      loggingOut: 'Logging out...',
      loggedOut: 'You have been logged out.',
    },
    login: {
      email: 'Email',
      password: 'Password',
      submit: 'Log In',
      registerPrompt: 'Or Sign Up',
    },
    register: {
      username: 'Username',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      submit: 'Sign Up',
      loginPrompt: 'Back to Log In',
    },
  },
} as const;
