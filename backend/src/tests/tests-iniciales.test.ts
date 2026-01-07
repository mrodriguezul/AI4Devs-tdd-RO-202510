import { addCandidate } from '../application/services/candidateService';
import { validateCandidateData } from '../application/validator';
import { PrismaClient } from '@prisma/client';

// Mock Prisma Client
jest.mock('@prisma/client', () => {
  const mockPrismaClient = {
    candidate: {
      create: jest.fn(),
    },
    education: {
      create: jest.fn(),
    },
    workExperience: {
      create: jest.fn(),
    },
    resume: {
      create: jest.fn(),
    },
  };
  return {
    PrismaClient: jest.fn(() => mockPrismaClient),
    Prisma: {
      PrismaClientInitializationError: class PrismaClientInitializationError extends Error {},
      PrismaClientKnownRequestError: class PrismaClientKnownRequestError extends Error {
        code: string;
        constructor(message: string, code: string) {
          super(message);
          this.code = code;
        }
      },
    },
  };
});

// Get mocked Prisma instance
const prisma = new PrismaClient();

// ==========================================
// TEST DATA FIXTURES
// ==========================================

// Simple candidate - only required fields
const validSimpleCandidateData = {
  firstName: 'Juan',
  lastName: 'Pérez',
  email: 'juan.perez@example.com',
  phone: '612345678',
  address: 'Calle Principal 123',
};

// Complex candidate - with educations, work experiences, and CV
const validComplexCandidateData = {
  firstName: 'María',
  lastName: 'García López',
  email: 'maria.garcia@example.com',
  phone: '698765432',
  address: 'Avenida Secundaria 456, Madrid',
  educations: [
    {
      institution: 'Universidad Complutense de Madrid',
      title: 'Ingeniería Informática',
      startDate: '2015-09-01',
      endDate: '2019-06-30',
    },
    {
      institution: 'ESIC Business School',
      title: 'Máster en Data Science',
      startDate: '2019-09-01',
      endDate: '2020-12-15',
    },
  ],
  workExperiences: [
    {
      company: 'Tech Solutions SA',
      position: 'Software Developer',
      description: 'Desarrollo de aplicaciones web con React y Node.js',
      startDate: '2020-01-15',
      endDate: '2022-03-31',
    },
    {
      company: 'Innovation Labs',
      position: 'Senior Full Stack Developer',
      description: 'Liderazgo técnico en proyectos de transformación digital',
      startDate: '2022-04-01',
      endDate: null,
    },
  ],
  cv: {
    filePath: '/uploads/resumes/maria-garcia-cv.pdf',
    fileType: 'application/pdf',
    uploadDate: new Date('2024-01-15'),
  },
};

// Invalid data samples for validation tests
const invalidCandidateData = {
  missingFirstName: {
    lastName: 'Pérez',
    email: 'test@example.com',
  },
  missingLastName: {
    firstName: 'Juan',
    email: 'test@example.com',
  },
  missingEmail: {
    firstName: 'Juan',
    lastName: 'Pérez',
  },
  invalidEmail: {
    firstName: 'Juan',
    lastName: 'Pérez',
    email: 'invalid-email',
  },
  invalidPhone: {
    firstName: 'Juan',
    lastName: 'Pérez',
    email: 'juan@example.com',
    phone: '123456789', // Invalid: should start with 6, 7, or 9
  },
  nameTooLong: {
    firstName: 'A'.repeat(101), // Exceeds 100 characters
    lastName: 'Pérez',
    email: 'juan@example.com',
  },
  addressTooLong: {
    firstName: 'Juan',
    lastName: 'Pérez',
    email: 'juan@example.com',
    address: 'A'.repeat(101), // Exceeds 100 characters
  },
  invalidEducation: {
    firstName: 'Juan',
    lastName: 'Pérez',
    email: 'juan@example.com',
    educations: [
      {
        // Missing institution
        title: 'Computer Science',
        startDate: '2020-01-01',
      },
    ],
  },
  invalidWorkExperience: {
    firstName: 'Juan',
    lastName: 'Pérez',
    email: 'juan@example.com',
    workExperiences: [
      {
        company: 'TechCorp',
        // Missing position
        startDate: '2020-01-01',
      },
    ],
  },
};

// Mock database responses
const mockSavedCandidate = {
  id: 1,
  firstName: 'Juan',
  lastName: 'Pérez',
  email: 'juan.perez@example.com',
  phone: '612345678',
  address: 'Calle Principal 123',
};

const mockSavedComplexCandidate = {
  id: 2,
  firstName: 'María',
  lastName: 'García López',
  email: 'maria.garcia@example.com',
  phone: '698765432',
  address: 'Avenida Secundaria 456, Madrid',
};

// ==========================================
// HELPER FUNCTIONS
// ==========================================

// Reset all mocks before each test
const resetMocks = () => {
  jest.clearAllMocks();
};

// ==========================================
// TEST SUITES (to be implemented in next steps)
// ==========================================

describe('Candidate Insertion - Unit Tests', () => {
  beforeEach(() => {
    resetMocks();
  });

  // Test suites will be added in the following steps
  describe('Suite 1: Receiving and Validating Candidate Form Data', () => {
    // ✅ Test 1: Valid candidate data passes validation
    it('should pass validation for valid simple candidate data', () => {
      expect(() => {
        validateCandidateData(validSimpleCandidateData);
      }).not.toThrow();
    });

    // ❌ Test 2: Missing required fields throw errors
    it('should throw error when firstName is missing', () => {
      expect(() => {
        validateCandidateData(invalidCandidateData.missingFirstName);
      }).toThrow('Invalid name');
    });

    it('should throw error when lastName is missing', () => {
      expect(() => {
        validateCandidateData(invalidCandidateData.missingLastName);
      }).toThrow('Invalid name');
    });

    it('should throw error when email is missing', () => {
      expect(() => {
        validateCandidateData(invalidCandidateData.missingEmail);
      }).toThrow('Invalid email');
    });

    // ❌ Test 3: Invalid email format throws error
    it('should throw error for invalid email format', () => {
      expect(() => {
        validateCandidateData(invalidCandidateData.invalidEmail);
      }).toThrow('Invalid email');
    });

    // ❌ Test 4: Invalid phone format throws error
    it('should throw error for invalid phone format', () => {
      expect(() => {
        validateCandidateData(invalidCandidateData.invalidPhone);
      }).toThrow('Invalid phone');
    });

    // ❌ Test 5: Name exceeds 100 characters throws error
    it('should throw error when firstName exceeds 100 characters', () => {
      expect(() => {
        validateCandidateData(invalidCandidateData.nameTooLong);
      }).toThrow('Invalid name');
    });

    // Additional validation tests
    it('should throw error when address exceeds 100 characters', () => {
      expect(() => {
        validateCandidateData(invalidCandidateData.addressTooLong);
      }).toThrow('Invalid address');
    });

    it('should throw error for invalid education data', () => {
      expect(() => {
        validateCandidateData(invalidCandidateData.invalidEducation);
      }).toThrow('Invalid institution');
    });

    it('should throw error for invalid work experience data', () => {
      expect(() => {
        validateCandidateData(invalidCandidateData.invalidWorkExperience);
      }).toThrow('Invalid position');
    });

    it('should pass validation for complex candidate data with educations and work experiences', () => {
      expect(() => {
        validateCandidateData(validComplexCandidateData);
      }).not.toThrow();
    });
  });

  describe('Suite 2: Saving Candidate Data to Database', () => {
    // ✅ Test 1: Successfully saves candidate with all required fields
    it('should save a simple candidate with only required fields', async () => {
      // Mock Prisma create method to return saved candidate
      (prisma.candidate.create as jest.Mock).mockResolvedValue(mockSavedCandidate);

      const result = await addCandidate(validSimpleCandidateData);

      // Verify that Prisma create was called with correct data
      expect(prisma.candidate.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          firstName: 'Juan',
          lastName: 'Pérez',
          email: 'juan.perez@example.com',
          phone: '612345678',
          address: 'Calle Principal 123',
        }),
      });

      // Verify the result
      expect(result).toEqual(mockSavedCandidate);
      expect(result.id).toBe(1);
      expect(result.email).toBe('juan.perez@example.com');
    });

    // ✅ Test 2: Successfully saves candidate with educations array
    it('should save a candidate with educations', async () => {
      const candidateWithEducation = {
        ...validSimpleCandidateData,
        educations: [
          {
            institution: 'Universidad Complutense',
            title: 'Ingeniería Informática',
            startDate: '2015-09-01',
            endDate: '2019-06-30',
          },
        ],
      };

      // Mock responses
      (prisma.candidate.create as jest.Mock).mockResolvedValue({
        ...mockSavedCandidate,
        id: 1,
      });
      (prisma.education.create as jest.Mock).mockResolvedValue({
        id: 1,
        candidateId: 1,
        institution: 'Universidad Complutense',
        title: 'Ingeniería Informática',
        startDate: new Date('2015-09-01'),
        endDate: new Date('2019-06-30'),
      });

      const result = await addCandidate(candidateWithEducation);

      // Verify candidate was saved
      expect(prisma.candidate.create).toHaveBeenCalled();
      expect(result).toBeDefined();
      expect(result.id).toBe(1);
    });

    // ✅ Test 3: Successfully saves candidate with workExperiences array
    it('should save a candidate with work experiences', async () => {
      const candidateWithExperience = {
        ...validSimpleCandidateData,
        workExperiences: [
          {
            company: 'Tech Solutions SA',
            position: 'Software Developer',
            description: 'Desarrollo de aplicaciones web',
            startDate: '2020-01-15',
            endDate: '2022-03-31',
          },
        ],
      };

      // Mock responses
      (prisma.candidate.create as jest.Mock).mockResolvedValue({
        ...mockSavedCandidate,
        id: 1,
      });
      (prisma.workExperience.create as jest.Mock).mockResolvedValue({
        id: 1,
        candidateId: 1,
        company: 'Tech Solutions SA',
        position: 'Software Developer',
        description: 'Desarrollo de aplicaciones web',
        startDate: new Date('2020-01-15'),
        endDate: new Date('2022-03-31'),
      });

      const result = await addCandidate(candidateWithExperience);

      // Verify candidate was saved
      expect(prisma.candidate.create).toHaveBeenCalled();
      expect(result).toBeDefined();
      expect(result.id).toBe(1);
    });

    // ✅ Test 4: Successfully saves candidate with CV/resume
    it('should save a candidate with CV/resume', async () => {
      const candidateWithCV = {
        ...validSimpleCandidateData,
        cv: {
          filePath: '/uploads/resumes/juan-perez-cv.pdf',
          fileType: 'application/pdf',
          uploadDate: new Date('2024-01-15'),
        },
      };

      // Mock responses
      (prisma.candidate.create as jest.Mock).mockResolvedValue({
        ...mockSavedCandidate,
        id: 1,
      });
      (prisma.resume.create as jest.Mock).mockResolvedValue({
        id: 1,
        candidateId: 1,
        filePath: '/uploads/resumes/juan-perez-cv.pdf',
        fileType: 'application/pdf',
        uploadDate: new Date('2024-01-15'),
      });

      const result = await addCandidate(candidateWithCV);

      // Verify candidate was saved
      expect(prisma.candidate.create).toHaveBeenCalled();
      expect(result).toBeDefined();
      expect(result.id).toBe(1);
    });

    // ✅ Test 5: Successfully saves complex candidate with all relations
    it('should save a complex candidate with educations, work experiences, and CV', async () => {
      // Mock responses
      (prisma.candidate.create as jest.Mock).mockResolvedValue({
        ...mockSavedComplexCandidate,
        id: 2,
      });
      (prisma.education.create as jest.Mock).mockResolvedValue({
        id: 1,
        candidateId: 2,
      });
      (prisma.workExperience.create as jest.Mock).mockResolvedValue({
        id: 1,
        candidateId: 2,
      });
      (prisma.resume.create as jest.Mock).mockResolvedValue({
        id: 1,
        candidateId: 2,
      });

      const result = await addCandidate(validComplexCandidateData);

      // Verify all data was saved
      expect(prisma.candidate.create).toHaveBeenCalled();
      expect(result).toBeDefined();
      expect(result.id).toBe(2);
      expect(result.email).toBe('maria.garcia@example.com');
    });

    // ❌ Test 6: Duplicate email throws specific error (P2002)
    it('should throw specific error when email already exists (P2002)', async () => {
      // Mock Prisma to throw duplicate key error with P2002 code
      const duplicateError: any = new Error('Unique constraint failed');
      duplicateError.code = 'P2002';
      duplicateError.meta = { target: ['email'] };
      (prisma.candidate.create as jest.Mock).mockRejectedValue(duplicateError);

      await expect(addCandidate(validSimpleCandidateData)).rejects.toThrow(
        'The email already exists in the database'
      );
    });

    // ❌ Test 7: Database error is properly handled
    it('should handle database connection errors', async () => {
      // Mock Prisma to throw a generic database error (not P2002)
      const dbError: any = new Error('Connection timeout');
      (prisma.candidate.create as jest.Mock).mockRejectedValue(dbError);

      await expect(addCandidate(validSimpleCandidateData)).rejects.toThrow(
        'Connection timeout'
      );
    });

    // ❌ Test 8: Validation error prevents database save
    it('should not save candidate when validation fails', async () => {
      await expect(
        addCandidate(invalidCandidateData.invalidEmail)
      ).rejects.toThrow();

      // Verify Prisma create was never called
      expect(prisma.candidate.create).not.toHaveBeenCalled();
    });
  });
});
