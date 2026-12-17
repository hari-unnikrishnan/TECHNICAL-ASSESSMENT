import { defineApp } from '@strapi/strapi';

export default defineApp({
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
    if (publicRole) {
      const actions = [
        'api::home-page.home-page.find',
        'api::service-page.service-page.find',
        'api::about-page.about-page.find',
        'api::contact-page.contact-page.find',
        'api::service-item.service-item.find',
        'api::service-item.service-item.findOne',
        'api::inquiry.inquiry.create',
      ];
      for (const action of actions) {
        const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
          where: { action, role: publicRole.id },
        });
        if (!existing) {
          await strapi.db.query('plugin::users-permissions.permission').create({ data: { action, role: publicRole.id } });
        }
      }
    }

    const seed = async (uid: string, data: unknown) => {
      const existing = await strapi.documents(uid as never).findFirst({});
      if (existing) {
        return;
      }
      await strapi.documents(uid as never).create({ data: data as never, status: 'published' });
    };

    await seed('api::home-page.home-page', {
      headline: 'Ideas shaped into measurable progress.',
      subheadline: 'Nexa helps organizations align strategy, technology and experience to create work that lasts.',
      coverImageUrl: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85',
      primaryActionText: 'Explore our services',
      primaryActionUrl: '/services',
      introTitle: 'Clarity for ambitious organizations.',
      introDescription: 'We combine thoughtful strategy, purposeful design and dependable delivery to help teams move from complex challenges to confident outcomes.',
      servicesTitle: 'How we help',
      servicesDescription: 'Integrated capabilities shaped around the question in front of you.',
      whyTitle: 'One joined-up team from start to finish.',
      whyDescription: 'We work closely with your people, making progress visible and decisions understandable.',
      whyItems: [
        { title: 'Senior-led collaboration', description: 'Experienced teams stay close to the work and accountable for outcomes.' },
        { title: 'Clarity over complexity', description: 'Practical language, transparent priorities and disciplined delivery.' },
        { title: 'Built to adapt', description: 'Solutions designed for real operating environments and lasting change.' },
      ],
      statistics: [
        { value: '8+', label: 'Years of integrated work' },
        { value: '4', label: 'Connected disciplines' },
        { value: '1', label: 'Accountable team' },
      ],
      featuredVisualUrl: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85',
      contactTitle: 'Bring us the challenge.',
      contactDescription: 'We will help you understand the options and define a useful path forward.',
      contactActionText: 'Start a conversation',
      highlights: [
        { title: 'Strategy with focus', description: 'Translate ambitious goals into practical roadmaps, clear priorities and actionable decisions.' },
        { title: 'Design for people', description: 'Create inclusive digital experiences grounded in real user needs and enduring brand value.' },
        { title: 'Technology that scales', description: 'Build adaptable platforms and services designed for dependable growth and long-term change.' },
        { title: 'Delivery that endures', description: 'Work in transparent, collaborative cycles that keep quality, learning and momentum connected.' },
      ],
    });

    await seed('api::service-page.service-page', {
      title: 'Services',
      subtitle: 'Integrated capabilities for meaningful transformation.',
      description: 'From the first strategic question to the final implementation detail, Nexa brings disciplines together around measurable outcomes.',
    });

    await seed('api::about-page.about-page', {
      organizationName: 'Nexa',
      pageHeading: 'Better work begins with shared purpose.',
      companyDescription: 'Nexa is a multidisciplinary team helping organizations create practical strategies, clear experiences and resilient digital services.',
      mission: 'To turn complex ideas into useful, accessible outcomes that create lasting value.',
      vision: 'A future where technology, people and purpose move forward together.',
      profileImageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
      milestones: [
        { year: '2018', title: 'Nexa founded', description: 'Established a small, collaborative consultancy focused on strategy and digital product design.' },
        { year: '2020', title: 'Integrated services', description: 'Expanded delivery to connect research, experience design, engineering and organizational change.' },
        { year: '2023', title: 'Regional partnerships', description: 'Built long-term partnerships with teams delivering essential services across multiple markets.' },
        { year: '2026', title: 'Responsible innovation', description: 'Launched a dedicated practice for accessible, sustainable and human-centered digital systems.' },
      ],
      team: [
        { name: 'Maya Chen', role: 'Managing Director', bio: 'Leads strategy and partnerships with a focus on clear decisions and durable organizational change.' },
        { name: 'Daniel Ortiz', role: 'Design Director', bio: 'Creates inclusive experiences by bringing research, service design and product thinking together.' },
        { name: 'Priya Nair', role: 'Technology Director', bio: 'Guides platform architecture and engineering delivery across complex digital programs.' },
      ],
    });

    await seed('api::contact-page.contact-page', {
      pageHeading: 'Start a conversation.',
      subtitle: 'Tell us about the opportunity, challenge or idea you are ready to move forward.',
      description: 'Share the essentials and Nexa will help define a thoughtful next step.',
    });

    const serviceCount = await strapi.db.query('api::service-item.service-item').count({});
    if (serviceCount === 0) {
      const services = [
        ['Digital strategy', 'Strategy', 'Align teams around customer needs, business priorities and an achievable path forward.', 'We combine discovery, research and collaborative planning to create actionable strategies that can guide investment and delivery.', 1, 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85'],
        ['Experience design', 'Design', 'Design clear, inclusive journeys across digital products and services.', 'Our service and experience designers turn insight into tested concepts, design systems and production-ready interfaces.', 2, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=85'],
        ['Product engineering', 'Technology', 'Build dependable web platforms and applications for evolving needs.', 'We design and implement accessible, maintainable applications with an emphasis on quality, observability and sustainable architecture.', 3, 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=85'],
        ['Data & insights', 'Technology', 'Create trusted information foundations and useful decision-making tools.', 'From data foundations to dashboards and measurement, we help teams turn fragmented information into practical insight.', 4, 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85'],
        ['Cloud modernization', 'Technology', 'Improve reliability and adaptability across existing application landscapes.', 'We assess current platforms and introduce pragmatic modernization patterns that reduce risk and improve operational clarity.', 5, 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85'],
        ['Organizational change', 'Consulting', 'Help teams adopt new ways of working without losing focus or trust.', 'Our change approaches connect leadership, teams and delivery through practical capability building and transparent governance.', 6, 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85'],
      ] as const;
      for (const [title, category, summary, detailedDescription, displayOrder, thumbnailUrl] of services) {
        await strapi.documents('api::service-item.service-item').create({
          data: {
            title,
            slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
            category,
            summary,
            detailedDescription,
            displayOrder,
            thumbnailUrl,
          },
          status: 'published',
        });
      }
    }
    const servicesForSlug = await strapi.documents('api::service-item.service-item').findMany({ status: 'published' });
    for (const service of servicesForSlug) {
      const record = service as unknown as { documentId: string; title?: string; slug?: string };
      if (!record.slug && record.title) {
        await strapi.documents('api::service-item.service-item').update({
          documentId: record.documentId,
          data: { slug: record.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') } as never,
          status: 'published',
        });
      }
    }
  },
});
