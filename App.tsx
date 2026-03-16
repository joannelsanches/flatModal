import { useState } from 'react';
import { StyleSheet, Text, View, Button, TouchableOpacity, Image } from 'react-native';
import Modal from 'react-native-modal';

interface Categoria {
  id: number;
  nome: string;
  imagem: any;
}
export default function App() {

  const [isVisible, setVisible] = useState(false);
  const [destino, setDestino] = useState<string | null>(null);

  const categorias = [
    {id:1, nome:'Músicas', imagem: require('./assets/musica.jpg')},
    {id:2, nome:'Series', imagem: require('./assets/serie.jpg')},
    {id:3, nome:'Filmes', imagem: require('./assets/filme.jpg')},
    {id:4, nome:'Livros', imagem: require('./assets/livro.jpg')}
  ];

  const trocar = () => {
    setVisible(!isVisible);
  };

  const escolherDestino = (item: Categoria) => {
    setDestino(item.nome);
    setVisible(false);
  };

  return (
    <View style={Styles.container}>
      <Text style={Styles.titulo}>
        Destino escolhido: {destino ? destino : "Nenhum"}
      </Text>

      <Button title='Escolher Destino' onPress={trocar} />
      
      <Modal
        isVisible={isVisible}
        style={Styles.modalContainer}
        animationIn={'slideInUp'}
        animationOut={'slideOutDown'}
        backdropOpacity={0.5}
        backdropColor='#000'
        onBackdropPress={trocar}
      >
        <View style={Styles.conteudoModal}>
          <Text style={Styles.textoModal}>Escolha um destino</Text>

          {categorias.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={Styles.item}
              onPress={() => escolherDestino(item)}
            >
              <Image source={item.imagem} style={Styles.imagem}/>
              <Text style={Styles.itemTexto}>{item.nome}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity onPress={trocar} style={Styles.botaoFechar}>
            <Text style={Styles.textoBotao}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </Modal>

    </View>
  )
}

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'#fff',
    alignItems:'center',
    justifyContent: 'center',
  },

  titulo: {
    fontSize: 20,
    marginBottom: 20,
  },

  modalContainer:{
    justifyContent:'center',
    alignItems:'center',
  },

  conteudoModal:{
    backgroundColor:'#fff',
    padding: 20,
    borderRadius: 20,
    alignItems:'center',
    width:'80%',
  },

  textoModal:{
    fontSize:18,
    textAlign:'center',
    marginBottom:20,
  },

  item:{
    padding:10,
    width:'100%',
    borderBottomWidth:1,
    borderColor:'#ddd',
    alignItems:'center'
  },

  imagem:{
    width:120,
    height:80,
    borderRadius:10,
    marginBottom:5
  },

  itemTexto:{
    fontSize:16,
    textAlign:'center'
  },

  botaoFechar: {
    backgroundColor:'#eeafaf',
    paddingVertical: 10,
    paddingHorizontal:30,
    borderRadius:10,
    marginTop:15
  },

  textoBotao:{
    color:'#fff',
    fontWeight:'bold',
  }
});
