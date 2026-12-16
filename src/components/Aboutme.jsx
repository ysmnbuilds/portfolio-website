function Aboutme() {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-360 flex-col gap-6">
        <h2 className="text-3xl font-semibold text-primary md:text-4xl">
          About me
        </h2>
        <h4 className="font-semibold">
          A developer with a user-centered mindset
        </h4>
        <p className="text-base text-secondary md:text-xl">
          I'm an ICT engineering student with a focus on frontend development
          and user experience. I enjoy combining technical problem-solving with
          thoughtful design to create intuitive digital experiences
        </p>
        <p className="text-base text-secondary md:text-xl">
          My background in healthcare has given me a practical understanding of
          user needs, communication and the importance of accessible, functional
          solutions.
        </p>
        <a href="/cv.pdf">View my CV →</a>
      </div>
    </section>
  );
}
export default Aboutme;
