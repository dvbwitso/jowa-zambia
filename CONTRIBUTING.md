# Contributing to JOWA

Thank you for your interest in contributing to JOWA (Job Opportunities Worldwide in Africa)! We welcome contributions from developers, designers, and professionals who want to help improve Zambia's job marketplace.

## 🎯 Ways to Contribute

- **Bug Reports**: Help us identify and fix issues
- **Feature Requests**: Suggest new functionality
- **Code Contributions**: Submit bug fixes and new features
- **Documentation**: Improve our guides and documentation
- **Testing**: Help test new features and report issues
- **Design**: Contribute to UI/UX improvements
- **Localization**: Help translate the platform

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git
- Basic knowledge of React, Next.js, and TypeScript
- Familiarity with Tailwind CSS (optional but helpful)

### Development Setup

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/jowa-zambia.git
   cd jowa-zambia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Visit the application**
   ```
   http://localhost:3000
   ```

## 📋 Development Guidelines

### Code Standards

#### TypeScript
- Use TypeScript for all new code
- Define proper interfaces and types
- Avoid `any` types where possible
- Use strict type checking

```typescript
// Good
interface JobFilters {
  location?: string;
  type?: JobType;
  salaryRange?: SalaryRange;
}

// Avoid
const filters: any = { ... };
```

#### React Components
- Use functional components with hooks
- Follow the single responsibility principle
- Use proper prop typing with interfaces
- Implement proper error boundaries

```typescript
// Good
interface JobCardProps {
  job: Job;
  onApply: (jobId: string) => void;
  isLoading?: boolean;
}

export function JobCard({ job, onApply, isLoading = false }: JobCardProps) {
  // Component logic
}
```

#### Styling
- Use Tailwind CSS for styling
- Follow the existing design system
- Ensure responsive design for all screen sizes
- Use semantic HTML elements

```tsx
// Good
<article className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
  <h2 className="text-xl font-semibold text-gray-900 mb-2">
    {job.title}
  </h2>
</article>
```

### File Organization

```
app/
├── (auth)/          # Authentication pages
├── dashboard/       # User dashboards
├── jobs/           # Job-related pages
└── globals.css     # Global styles

components/
├── ui/             # Reusable UI components
├── forms/          # Form components
└── layout/         # Layout components

lib/
├── data.ts         # Data management
├── utils.ts        # Utility functions
└── validations.ts  # Form validations

types/
└── index.ts        # Type definitions
```

### Data Management

Since JOWA uses localStorage for data persistence:

1. **Always check browser environment**
   ```typescript
   if (typeof window !== 'undefined') {
     // localStorage operations
   }
   ```

2. **Handle errors gracefully**
   ```typescript
   try {
     localStorage.setItem(key, value);
   } catch (error) {
     console.error('Storage error:', error);
   }
   ```

3. **Use the provided data functions**
   ```typescript
   import { saveJob, getAllJobs } from '@/lib/data';
   ```

## 🔧 Pull Request Process

### Before Submitting

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow coding standards
   - Write clear commit messages
   - Update documentation if needed

3. **Test your changes**
   ```bash
   npm run build
   npm run lint
   ```

4. **Update documentation**
   - Update README if needed
   - Add JSDoc comments for new functions
   - Update CHANGELOG.md

### Commit Message Format

Use the conventional commit format:

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```bash
git commit -m "feat(jobs): add advanced search filters"
git commit -m "fix(auth): resolve login redirect issue"
git commit -m "docs(api): update localStorage functions"
```

### Pull Request Template

When creating a PR, include:

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring
- [ ] Other: ___

## Testing
- [ ] Manual testing completed
- [ ] Cross-browser testing done
- [ ] Mobile responsiveness verified

## Screenshots
Include screenshots for UI changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No console errors/warnings
```

## 🧪 Testing Guidelines

### Manual Testing

1. **Test all user flows**
   - Registration and login
   - Job posting and application
   - Profile management
   - Search and filtering

2. **Cross-browser testing**
   - Chrome, Firefox, Safari, Edge
   - Mobile browsers

3. **Responsive design**
   - Desktop (1920px+)
   - Tablet (768px - 1024px)
   - Mobile (320px - 767px)

### Test Data

Use the provided demo data functions:

```typescript
import { seedDemoData, clearAllData } from '@/lib/data';

// For testing
seedDemoData();

// Reset after testing
clearAllData();
```

## 🎨 Design Guidelines

### Color Palette

- **Primary**: Orange (#F97316) - Energy and opportunity
- **Secondary**: Emerald (#10B981) - Growth and success
- **Accent**: Yellow (#EAB308) - Optimism and prosperity
- **Neutral**: Gray scale for text and backgrounds

### Typography

- **Primary Font**: Inter
- **Headings**: Font weights 600-700
- **Body Text**: Font weight 400
- **Emphasis**: Font weight 500

### Component Patterns

Follow existing patterns for consistency:

```tsx
// Card pattern
<Card className="p-6">
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content
  </CardContent>
</Card>

// Button variations
<Button variant="default">Primary Action</Button>
<Button variant="outline">Secondary Action</Button>
<Button variant="ghost">Tertiary Action</Button>
```

## 🌍 Localization

### Adding New Languages

1. Create language files in `locales/`
2. Update language selector component
3. Test all UI elements
4. Ensure proper RTL support if needed

### Zambian Context

- Use ZMW currency throughout
- Include local provinces and cities
- Consider local business practices
- Use appropriate professional terminology

## 🐛 Bug Reports

### Before Reporting

1. Check existing issues
2. Reproduce the bug
3. Test in different browsers
4. Clear localStorage and retry

### Bug Report Template

```markdown
**Bug Description**
Clear description of the issue

**Steps to Reproduce**
1. Go to...
2. Click on...
3. See error

**Expected Behavior**
What should happen

**Screenshots**
Include relevant screenshots

**Environment**
- Browser: [e.g., Chrome 91]
- OS: [e.g., macOS 12]
- Device: [e.g., iPhone 12]

**Additional Context**
Any other relevant information
```

## 💡 Feature Requests

### Feature Request Template

```markdown
**Feature Description**
Clear description of the proposed feature

**Problem Statement**
What problem does this solve?

**Proposed Solution**
How should this feature work?

**Alternatives Considered**
Other solutions you've considered

**Additional Context**
Mockups, examples, or references
```

## 📚 Resources

### Learning Materials

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/)

### JOWA-Specific Resources

- [Architecture Documentation](ARCHITECTURE.md)
- [API Documentation](API.md)
- [Deployment Guide](DEPLOYMENT.md)

## 🤝 Community Guidelines

### Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Respect different perspectives and experiences

### Getting Help

- **GitHub Issues**: Technical questions and bugs
- **GitHub Discussions**: General questions and ideas
- **Email**: dev@jowa-zambia.com for sensitive issues

## 🎉 Recognition

Contributors will be recognized in:

- CHANGELOG.md for significant contributions
- GitHub repository contributors list
- Project documentation credits
- Annual contributor appreciation

## 📄 License

By contributing to JOWA, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for helping make JOWA better for Zambia's professional community!** 🇿🇲

For questions about contributing, please reach out to our team at dev@jowa-zambia.com or open a GitHub discussion.
