import React from 'react';

const TeamMemberCard: React.FC<{
  imageUrl: string;
  name: string;
  title: string;
  bio: string;
}> = ({ imageUrl, name, title, bio }) => (
  <div className="bg-eburon-gray-dark border border-white/10 rounded-xl p-6 text-center flex flex-col items-center">
    <img
      src={imageUrl}
      alt={`Portrait of ${name}`}
      className="w-32 h-32 rounded-full object-cover mb-4 border-2 border-eburon-gray-medium"
    />
    <h3 className="text-xl font-bold text-white">{name}</h3>
    <p className="text-eburon-cyan font-semibold mb-3">{title}</p>
    <p className="text-eburon-gray-light text-sm max-w-sm">{bio}</p>
  </div>
);

const Team: React.FC = () => {
  return (
    <section id="team" className="py-20 md:py-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight">
          Meet the Leadership
        </h2>
        <p className="mt-6 text-lg md:text-xl text-eburon-gray-light max-w-2xl mx-auto">
          Driven by pioneers and innovators in the world of artificial intelligence and technology.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <TeamMemberCard
          name="Jo Lernout"
          title="Founder"
          imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwvhScBl58NKj7T4XetuSnsaka357Mvx-mqPQAWZvqaJLOqhblGzoF7hQ&s=10"
          bio="A globally recognized pioneer in speech recognition, Jo co-founded Lernout & Hauspie, laying the foundational groundwork for modern voice AI. His decades of expertise and visionary insights continue to drive the future of human-computer interaction."
        />
        <TeamMemberCard
          name="Stephen Lernout"
          title="CEO"
          imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf49z90NWV8gek6JdXdywzfm-8-DisQ_ezsAwcFeb7c-v8eotPHeB4NPc&s=10"
          bio="As CEO, Stephen leads Eburon's mission to revolutionize conversational AI. With a background in scaling innovative technology ventures, he focuses on delivering powerful, secure, and seamlessly integrated enterprise solutions."
        />
      </div>
    </section>
  );
};

export default Team;