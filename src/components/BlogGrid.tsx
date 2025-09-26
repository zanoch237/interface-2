import React from 'react';
import BlogCard from './BlogCard';

interface BlogGridProps {
  activeFilter: string;
  searchQuery: string;
}

export default function BlogGrid({ activeFilter, searchQuery }: BlogGridProps) {
  const blogPosts = [
    {
      id: 1,
      title: "Design In The Age",
      excerpt: "Dans ce blog, nous explorons comment les designers peuvent s'adapter à l'ère de l'intelligence artificielle.",
      category: "UI/UX Design",
      author: "Design Team",
      date: "Jan 15, 2025",
      image: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["Design", "UI/UX"]
    },
    {
      id: 2,
      title: "Optimiser son Frontend",
      excerpt: "Découvrez comment améliorer la performance et l'accessibilité de vos applications React et JavaScript.",
      category: "Frontend",
      author: "Dev Team",
      date: "Jan 12, 2025",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["React", "JavaScript"]
    },
    {
      id: 3,
      title: "UX et Recherche Cognitive",
      excerpt: "Ce blog présente des études et analyses sur l'expérience utilisateur moderne",
      category: "Cognitive",
      author: "Research Team",
      date: "Jan 10, 2025",
      image: "https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=600",
      tags: ["Research", "UX"]
    }
  ];

  // Filtrer les posts par filtre et recherche sur tout le contenu
  const filteredPosts = blogPosts.filter(post => {
    const matchesFilter = activeFilter === 'all' || 
      post.category.toLowerCase().includes(activeFilter.replace('-', ' ')) ||
      post.tags.some(tag => tag.toLowerCase().includes(activeFilter.replace('-', ' ')));

    // Recherche sur titre, extrait, catégorie, tags et auteur
    const search = searchQuery.toLowerCase();
    const matchesSearch = search === '' ||
      post.title.toLowerCase().includes(search) ||
      post.excerpt.toLowerCase().includes(search) ||
      post.category.toLowerCase().includes(search) ||
      post.author.toLowerCase().includes(search) ||
      post.tags.some(tag => tag.toLowerCase().includes(search));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredPosts.map((post) => (
        <BlogCard
          key={post.id}
          title={post.title}
          excerpt={post.excerpt}
          category={post.category}
          author={post.author}
          date={post.date}
          image={post.image}
          tags={post.tags}
        />
      ))}
    </div>
  );
}