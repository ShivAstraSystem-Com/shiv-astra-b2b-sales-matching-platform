
import { BlogGrid } from '../blog/blog-grid'

export function LibraryBlogGrid(props: any) {
    // Force specific library defaults if not overridden
    const finalProps = {
        ...props,
        headline: props.headline || "Latest Insights",
        subheadline: props.subheadline || "Explore our latest articles.",
        displayLimit: props.displayLimit || 12,
        showCategories: props.showCategories ?? true,
        // Ensure we pass through any injected posts
        posts: props.posts
    }

    return <BlogGrid {...finalProps} />
}
