import { SectionDefinition } from '../types'
import { LayoutList } from 'lucide-react'
import { BlogGrid } from '../../sections/blog/blog-grid'

export const blogGridDefinition: SectionDefinition = {
    type: 'blog_grid',
    label: 'Blog Grid',
    category: 'Content',
    component: BlogGrid,
    icon: LayoutList,
    schema: {
        headline: {
            type: 'text',
            label: 'Headline',
            default: 'Latest Insights',
        },
        subheadline: {
            type: 'text',
            label: 'Subheadline',
            default: 'Explore our latest articles and updates.',
        },
        displayLimit: {
            type: 'text',
            label: 'Number of Posts',
            default: 3,
        },
        showCategories: {
            type: 'boolean',
            label: 'Show Categories',
            default: true,
        },
        posts: {
            type: 'repeater',
            label: 'Blog Posts',
            itemSchema: {
                title: { type: 'text', label: 'Title' },
                excerpt: { type: 'text', label: 'Excerpt' },
                date: { type: 'text', label: 'Date' },
                author: { type: 'text', label: 'Author' },
                category: { type: 'text', label: 'Category' },
                image: { type: 'image', label: 'Image' },
                // Use 'link' or 'url' depending on what BlogGrid expects? inner component uses post.image, post.title. Link is not implemented in inner component? 
                // Inner component has: 
                // <span ...>Read Article <ArrowRight .../></span>
                // It doesn't wrap in Link?
                // Let's check BlogGrid implementation again...
            }
        }
    },
    defaultProps: {
        headline: 'Latest Insights',
        subheadline: 'Explore our latest articles and updates.',
        displayLimit: 3,
        showCategories: true,
        posts: [],
        style: {
            paddingTop: '80px',
            paddingBottom: '80px',
            theme: 'light',
        },
    },
}
