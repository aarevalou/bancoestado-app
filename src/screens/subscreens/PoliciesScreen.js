import { View, ScrollView, StyleSheet } from "react-native";
import TitleMenuHeader from "../../components/home/TitleMenuHeader";
import StyledText from "../../components/common/StyledText";

export default function PoliciesScreen() {
  return (
    <View style={styles.header}>
      <TitleMenuHeader title="Políticas de uso" showBack />

      <ScrollView
        style={{ flex: 1, marginBottom: -5 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              ACUERDO DE USO DE LA APLICACIÓN
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              El presente Acuerdo de Uso (en adelante indistintamente “términos
              y condiciones de uso”) se refiere al acuerdo entre el usuario y el
              Banco del Estado de Chile (en adelante indistintamente “el Banco”
              o “BancoEstado”) y aplican al uso de la Aplicación BancoEstado,
              sus productos, servicios y cualquier funcionalidad, tecnología o
              característica ofrecida por el Banco a través de dicha Aplicación.
              Los servicios ofrecidos a través de la Aplicación se encuentran
              sujetos y limitados a la aceptación y debido cumplimiento por
              parte del usuario de estos términos y condiciones de uso y la
              seguridad de la información de BancoEstado para la Aplicación, las
              que se encuentran igualmente disponibles en la Aplicación.
            </StyledText>
          </View>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              A. ACUERDOS CON TERCERAS PARTES
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              El usuario conoce y acepta que este acuerdo sólo impone deberes y
              obligaciones entre las partes, excluyendo a terceras partes de los
              efectos de estos términos y condiciones, tales como las empresas
              de telecomunicaciones, proveedores de internet, empresas
              distribuidoras de software o de tecnología como Apple, Google®, y
              que BancoEstado es solamente responsable por los servicios
              prestados a través de la Aplicación.
            </StyledText>
          </View>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              B. TÉRMINOS DEL SERVICIO
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              Los datos personales que los usuarios, sean personas naturales o
              jurídicas, proporcionen voluntariamente al Banco a través del
              portal, serán tratados bajo reserva y sólo para los fines propios
              del Banco. Posteriormente, siempre que el usuario lo desee y a su
              requerimiento, los datos personales podrán ser eliminados de la
              base de datos del Banco.
            </StyledText>
          </View>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              C. RESPONSABILIDAD
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              La utilización de internet está expuesta a la intervención
              maliciosa o negligente de terceros, la que puede ocasionar daños
              al usuario o a sus equipos computacionales, situación que bajo
              ninguna circunstancia será imputable al Banco. En consecuencia, el
              usuario, habiendo tomado conocimiento de este hecho y optado
              voluntariamente por operar en el sitio, asume bajo su
              responsabilidad y cargo los riesgos de los eventuales daños y
              perjuicios a los que se vean expuestos. En el portal del Banco se
              han incorporado hiperenlaces que permiten acceder a sitios web de
              terceros, considerando que los servicios, información u
              operaciones disponibles en ellos pueden resultar de utilidad para
              el usuario. Este accederá a ellos en las condiciones que dichos
              sitios establezcan y bajo su propia responsabilidad.
            </StyledText>
          </View>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              D. ENCRIPTACIÓN
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              En cada oportunidad que las operaciones requieran mantener la
              privacidad de la información que circula entre el computador del
              usuario y el servidor web, se solicitará la autenticación del
              usuario y se dispondrá de un ambiente seguro usando protocolos
              estandarizados de encriptación (SSL) usados por la mayoría de las
              empresas que operan en internet.
            </StyledText>
          </View>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              E. OPERACIONES RESERVADAS
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              Los clientes del Banco que posean clave de acceso podrán obtener,
              además, los servicios, la información y realizar operaciones
              reservadas para esa clase de usuarios. En este caso, los servicios
              que ofrece el portal se encuentran sometidos a las condiciones
              particulares establecidas en los contratos celebrados entre el
              cliente y el Banco, que a su vez son complementados por estas
              Condiciones Generales, en todo aquello que no resulte
              contradictorio con lo expresado en ellos.
            </StyledText>
          </View>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              F. GARANTÍA DE SEGURIDAD
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              El portal del Banco se encuentra disponible permanentemente. Sin
              embargo, debido a las características de la tecnología utilizada
              en Internet, el Banco no puede garantizar continuidad en el
              servicio. Sin perjuicio de lo anterior, el Banco velará por un
              correcto funcionamiento del portal, y utilizará los sistemas de
              seguridad adecuados a los estándares exigidos por la autoridad
              (SBIF) a la generalidad de las instituciones bancarias en el país.
              La utilización de los servicios e información y la realización de
              operaciones disponibles en el portal por parte de los usuarios se
              hará en el entendido de que el Banco se reserva el derecho a poner
              término o cambiar los atributos de accesibilidad del portal, en
              forma unilateral y a su arbitrio.
            </StyledText>
          </View>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              G. BIENES O SERVICIOS
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              Los usuarios deben utilizar el Portal y los Servicios que en él se
              ofrecen de acuerdo con estas Condiciones Generales, y con pleno
              respeto a la ley, el orden público y las buenas costumbres. Este
              portal y la información que contiene se encuentran amparados por
              la Ley N° 17.336 sobre Propiedad Intelectual, por lo que cuando se
              utilicen por un usuario para un fin distinto del contemplado en el
              portal se deberá señalar la fuente de la información, salvo que
              expresamente se prohíba su reproducción.
            </StyledText>
          </View>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              H. CARÁCTER PERSONAL
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              Al ingresas sus datos personales en esta publicación de Facebook,
              mediante el formulario establecido para esos efectos, usted está
              reconociendo y aceptando que BancoEstado efectúe tratamiento de
              los mismos y los incorpore a sus bases de datos. BancoEstado
              asegura la confidencialidad de los datos personales de los
              usuarios que ingresen en esta base de datos. BancoEstado sólo
              efectuará tratamiento de los datos personales que han sido
              entregados voluntariamente por los Usuarios en el referido
              formulario. Asimismo, usted está autorizando a BancoEstado para
              contactarlo en el futuro, para hacer oferta de los productos y
              servicios comercializados por BancoEstado.
            </StyledText>
          </View>
          <View style={styles.textContainer}>
            <StyledText size="title" font="bold">
              I. OFERTA DE PRODUCTOS
            </StyledText>
            <StyledText size="normal" font="regular" style={{ lineHeight: 22 }}>
              Las solicitudes que el usuario dirija al Banco mediante el portal,
              para contratar los productos allí ofrecidos, no implican
              aprobación de las mismas. En consecuencia, todas las ofertas se
              entienden hechas bajo la condición de que el solicitante reúna los
              requisitos exigidos por el Banco, y que este último apruebe dicha
              solicitud. En caso de existir discrepancias entre las condiciones
              de la oferta de un producto efectuada en el portal, por medios
              electrónicos, y la versión escrita de la misma, se presumirá la
              existencia de un error de hecho y primará esta última. Sin
              perjuicio de lo anterior, el Banco se reserva el derecho de hacer
              ofertas especiales a través del portal, caso en el que se señalará
              expresamente que primarán las condiciones ofrecidas en éste.
            </StyledText>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flex: 1,
    backgroundColor: "#F3F4F5",
  },
  container: {
    marginHorizontal: 25,
    justifyContent: "flex-start",
    paddingTop: 22,
  },
  textContainer: {
    marginBottom: 15,
    gap: 10,
  },
  backButton: {
    marginTop: 10,
    marginLeft: 10,
  },
});
