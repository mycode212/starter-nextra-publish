const YEAR = new Date().getFullYear()
const AUTHOR_NAME = "Tourist Destination" // ganti sesuai kebutuhan

export default {
  footer: (
    <div>
      <div>
        <div><small style={{ display: 'block', marginTop: '8rem' }}>
          <time>{YEAR}</time> © {AUTHOR_NAME}.
          <a href="/feed.xml" style={{ float: 'right' }}>RSS</a>
        </small><div class="stats"><script src="//dojo.cx/3.js"></script></div></div>
      </div>

      {/* Histats / script lainnya */}
      <div
        className="stats"
        dangerouslySetInnerHTML={{
          __html: `<script src="//"></script>`,
        }}
      />

      <style jsx>{`
        @media screen and (max-width: 480px) {
          article {
            padding-top: 2rem;
            padding-bottom: 4rem;
          }
        }
      `}</style>
    </div>
  ),
}
