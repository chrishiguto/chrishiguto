import { Container } from 'components/Container'
import Heading from 'components/Heading'
import Text from 'components/Text'

const SectionHero = () => (
  <section className="flex relative p-10">
    <Container size="large">
      <Heading size="huge">Hey! I&apos;m Christiano.</Heading>
      <div className="mt-4">
        <Text>
          I&apos;m a front-end developer, developing applications using React
          and React Native.
        </Text>
        <Text>
          Currently learning <strong className="text-rust">Rust</strong> and
          challenging myself to develop awesome projects!
        </Text>
      </div>
      <div className="mt-8">
        <Text>
          During my journey I worked in several cool projects and I was able to
          delivery great results.
        </Text>
        <Text>
          During my journey I worked in several cool projects and I was able to
          delivery great results. Please do sodaisj aksjd kajsdao
        </Text>
      </div>
    </Container>
  </section>
)

export default SectionHero
