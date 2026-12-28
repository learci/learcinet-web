import fs from "node:fs";
import path from "node:path";
import { Document, Font, Image, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

// No partir palabras al final del renglón.
Font.registerHyphenationCallback((word) => [word]);

const NAVY = "#0b1a3d";
const BLUE = "#0b57d0";
const GRAY = "#4a5568";

const s = StyleSheet.create({
  page: { paddingTop: 34, paddingBottom: 40, paddingHorizontal: 40, fontFamily: "Helvetica", fontSize: 9.5, lineHeight: 1.4, color: "#1a2233" },
  header: { flexDirection: "row", alignItems: "center", marginTop: -34, marginHorizontal: -40, marginBottom: 14, paddingVertical: 20, paddingHorizontal: 40, backgroundColor: NAVY, color: "#ffffff" },
  name: { fontFamily: "Helvetica-Bold", fontSize: 23, lineHeight: 1.15 },
  headline: { marginTop: 3, color: "#8fe3ff", fontFamily: "Helvetica-Bold", fontSize: 10.5 },
  contact: { marginTop: 7, fontSize: 9.5 },
  headerLink: { color: "#ffffff", textDecoration: "none" },
  photo: { width: 74, height: 74, borderRadius: 37, objectFit: "cover" },
  h2: { marginTop: 11, marginBottom: 5, paddingBottom: 2, borderBottomWidth: 1, borderBottomColor: BLUE, color: NAVY, fontFamily: "Helvetica-Bold", fontSize: 12 },
  bold: { fontFamily: "Helvetica-Bold" },
  metrics: { flexDirection: "row", marginTop: 9, paddingVertical: 8, backgroundColor: "#eef4fd" },
  metric: { flex: 1, paddingHorizontal: 9, alignItems: "center" },
  metricValue: { color: BLUE, fontFamily: "Helvetica-Bold", fontSize: 15, lineHeight: 1.2 },
  metricLabel: { color: GRAY, fontSize: 8, textAlign: "center", lineHeight: 1.25 },
  row: { flexDirection: "row", marginBottom: 2.5 },
  rowTitle: { width: 128, fontFamily: "Helvetica-Bold", color: NAVY },
  grow: { flex: 1 },
  job: { marginTop: 7 },
  jobTop: { flexDirection: "row", justifyContent: "space-between" },
  role: { flex: 1, paddingRight: 12, fontFamily: "Helvetica-Bold", fontSize: 10.5, color: NAVY },
  gray: { color: GRAY },
  item: { flexDirection: "row", marginTop: 2 },
  dot: { width: 10, color: BLUE },
  link: { color: BLUE, textDecoration: "none" },
  footer: { position: "absolute", bottom: 18, left: 40, right: 40, flexDirection: "row", justifyContent: "space-between", color: GRAY, fontSize: 8 },
});

function Item({ title, children }) {
  return (
    <View style={s.item} wrap={false}>
      <Text style={s.dot}>•</Text>
      <Text style={s.grow}><Text style={s.bold}>{title}: </Text>{children}</Text>
    </View>
  );
}

function Study({ item }) {
  return (
    <View style={s.jobTop} wrap={false}>
      <Text style={[s.grow, { paddingRight: 12, marginBottom: 2 }]}><Text style={s.bold}>{item.title}</Text> · {item.place}</Text>
      <Text style={s.gray}>{item.year}</Text>
    </View>
  );
}

export default function CvDocument({ cv }) {
  const photo = cv.photo ? fs.readFileSync(path.join(process.cwd(), "public", cv.photo)) : null;
  const online = "learcinet.com/cv/edder-mora";

  return (
    <Document title={`CV ${cv.name}`} author={cv.name} subject={cv.headline} language="es-MX">
      <Page size="LETTER" style={s.page}>
        <View style={s.header}>
          <View style={s.grow}>
            <Text style={s.name}>{cv.name}</Text>
            <Text style={s.headline}>{cv.headline}</Text>
            <Text style={s.contact}>
              {cv.location}  |  {cv.contact.phone}  |  <Link src={`mailto:${cv.contact.email}`} style={s.headerLink}>{cv.contact.email}</Link>
            </Text>
            <Text style={{ fontSize: 9.5 }}>
              CV interactivo: <Link src={`https://${online}`} style={s.headerLink}>{online}</Link>
              {cv.contact.linkedin ? <Text>  |  <Link src={cv.contact.linkedin} style={s.headerLink}>{cv.contact.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</Link></Text> : null}
            </Text>
          </View>
          {photo ? <Image src={{ data: photo, format: "jpg" }} style={s.photo} /> : null}
        </View>

        <Text style={[s.h2, { marginTop: 0 }]}>Perfil</Text>
        <Text>{cv.profile}</Text>
        <View style={s.metrics}>
          {cv.metrics.map((m) => (
            <View key={m.label} style={s.metric}>
              <Text style={s.metricValue}>{m.prefix}{m.value}{m.suffix}</Text>
              <Text style={s.metricLabel}>{m.label}</Text>
            </View>
          ))}
        </View>

        <Text style={s.h2}>Habilidades</Text>
        {cv.skillGroups.map((group) => (
          <View key={group.title} style={s.row}>
            <Text style={s.rowTitle}>{group.title}</Text>
            <Text style={s.grow}>{group.skills.map((x) => x.name.replaceAll(" · ", ", ")).join(", ")}</Text>
          </View>
        ))}
        <View style={s.row}>
          <Text style={s.rowTitle}>Herramientas</Text>
          <Text style={s.grow}>{cv.tools.replaceAll(" · ", ", ")}</Text>
        </View>

        <Text style={s.h2}>Productos propios</Text>
        {cv.projects.map((project) => (
          <View key={project.name} style={s.item} wrap={false}>
            <Text style={s.dot}>•</Text>
            <Text style={s.grow}>
              <Link src={project.href} style={[s.link, s.bold]}>{project.name}</Link> ({project.kind}): {project.description}
            </Text>
          </View>
        ))}

        <Text style={s.h2} minPresenceAhead={90}>Experiencia laboral</Text>
        {cv.experience.map((job, index) => (
          <View key={`${job.role}-${job.period}`} style={index ? s.job : null}>
            <View wrap={false} minPresenceAhead={40}>
              <View style={s.jobTop}>
                <Text style={s.role}>{job.role}</Text>
                <Text style={s.bold}>{job.period}</Text>
              </View>
              <Text style={s.gray}>{[job.company, job.detail].filter(Boolean).join(" · ")}</Text>
            </View>
            {job.achievements.map((a) => <Item key={a.title} title={a.title}>{a.text}</Item>)}
          </View>
        ))}

        <Text style={s.h2} minPresenceAhead={50}>Educación</Text>
        {cv.education.map((item) => <Study key={item.title} item={item} />)}
        <Text style={s.h2} minPresenceAhead={50}>Cursos y certificaciones</Text>
        {cv.courses.map((item) => <Study key={item.title} item={item} />)}
        <Text style={{ marginTop: 8 }}><Text style={s.bold}>Idiomas: </Text>{cv.languages}</Text>

        <View style={s.footer} fixed>
          <Text>{cv.name} · {cv.updated}</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} de ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
