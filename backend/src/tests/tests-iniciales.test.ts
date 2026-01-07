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
        // Tests will be added in Step 2
    });

    describe('Suite 2: Saving Candidate Data to Database', () => {
        // Tests will be added in Step 3
    });
});
