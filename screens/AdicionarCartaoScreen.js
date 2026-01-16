import React, { useState } from "react";
import { SafeAreaView, View, ScrollView, Image, Text, TextInput, TouchableOpacity } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AdicionarCartaoScreen({ navigation }) {
	const [textInput1, onChangeTextInput1] = useState('');
	const [textInput2, onChangeTextInput2] = useState('');
	const [textInput3, onChangeTextInput3] = useState('');
	const [textInput4, onChangeTextInput4] = useState('');
	const [textInput5, onChangeTextInput5] = useState('');
	
	return (
		<SafeAreaView 
			style={{
				flex: 1,
				backgroundColor: "#FFFFFF",
			}}>
			<ScrollView  
				style={{
					flex: 1,
					backgroundColor: "#FFFEEF",
					shadowColor: "#00000040",
					shadowOpacity: 0.3,
					shadowOffset: {
					    width: 0,
					    height: 4
					},
					shadowRadius: 4,
					elevation: 4,
				}}>
				<View 
					style={{
						alignItems: "flex-end",
						backgroundColor: "#F1EB41",
						paddingVertical: 2,
						paddingRight: 25,
					}}>
					<TouchableOpacity onPress={() => navigation.navigate('Perfil')}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/yk9556qe_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={{
								width: 70,
								height: 21,
							}}
						/>
					</TouchableOpacity>
				</View>
				<View 
					style={{
						marginBottom: 48,
					}}>
					<TouchableOpacity 
						onPress={() => navigation.goBack()}
						style={{
							flexDirection: "row",
							alignItems: "center",
							backgroundColor: "#F1F130",
							borderTopRightRadius: 6,
							paddingVertical: 9,
						}}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/5ld9utmm_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={{
								width: 32,
								height: 32,
								marginHorizontal: 16,
							}}
						/>
						<Text 
							style={{
								color: "#2C2C2C",
								fontSize: 30,
							}}>
							{"byKeria"}
						</Text>
					</TouchableOpacity>
					<View 
						style={{
							backgroundColor: "#F1F130",
							borderRadius: 20,
							paddingLeft: 6,
							marginHorizontal: 16,
							shadowColor: "#00000040",
							shadowOpacity: 0.3,
							shadowOffset: {
							    width: 0,
							    height: 4
							},
							shadowRadius: 4,
							elevation: 4,
						}}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/f66r69w6_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={{
								borderRadius: 20,
								width: 158,
								height: 111,
							}}
						/>
						<View 
							style={{
								position: "absolute",
								bottom: 37,
								right: 0,
								left: 0,
								alignItems: "center",
							}}>
							<Text 
								style={{
									color: "#000000",
									fontSize: 20,
									fontWeight: "bold",
								}}>
								{"Adicionar cartão"}
							</Text>
						</View>
					</View>
				</View>
				<View 
					style={{
						alignItems: "center",
						backgroundColor: "#F1F130",
						paddingTop: 56,
					}}>
					<View 
						style={{
							alignSelf: "stretch",
							marginBottom: 32,
							marginHorizontal: 16,
						}}>
						<View 
							style={{
								paddingTop: 4,
								marginBottom: 14,
							}}>
							<View 
								style={{
									alignSelf: "flex-start",
									marginBottom: 16,
									marginLeft: 27,
								}}>
								<Text 
									style={{
										color: "#50504D",
										fontSize: 22,
									}}>
									{"Número do cartão"}
								</Text>
							</View>
							<TextInput
								placeholder={"Digite o número do cartão"}
								value={textInput1}
								onChangeText={onChangeTextInput1}
								style={{
									color: "#787575",
									fontSize: 18,
									backgroundColor: "#FFFEEF",
									borderRadius: 32,
									paddingVertical: 19,
									paddingHorizontal: 31,
								}}
							/>
						</View>
						<View 
							style={{
								paddingTop: 5,
								marginBottom: 19,
							}}>
							<View 
								style={{
									alignSelf: "flex-start",
									marginBottom: 16,
									marginLeft: 27,
								}}>
								<Text 
									style={{
										color: "#51514D",
										fontSize: 22,
									}}>
									{"Nome do titular"}
								</Text>
							</View>
							<TextInput
								placeholder={"Digite o nome do titular do cartão"}
								value={textInput2}
								onChangeText={onChangeTextInput2}
								style={{
									color: "#787575",
									fontSize: 18,
									backgroundColor: "#FFFEEF",
									borderRadius: 32,
									paddingVertical: 19,
									paddingHorizontal: 31,
								}}
							/>
						</View>
						<View 
							style={{
								paddingTop: 5,
								marginBottom: 19,
							}}>
							<View 
								style={{
									alignSelf: "flex-start",
									marginBottom: 16,
									marginLeft: 27,
								}}>
								<Text 
									style={{
										color: "#51514D",
										fontSize: 22,
									}}>
									{"Validade"}
								</Text>
							</View>
							<TextInput
								placeholder={"MM/AA"}
								value={textInput3}
								onChangeText={onChangeTextInput3}
								style={{
									color: "#787575",
									fontSize: 18,
									backgroundColor: "#FFFEEF",
									borderRadius: 32,
									paddingVertical: 19,
									paddingHorizontal: 31,
								}}
							/>
						</View>
						<View 
							style={{
								paddingTop: 5,
								marginBottom: 19,
							}}>
							<View 
								style={{
									alignSelf: "flex-start",
									marginBottom: 16,
									marginLeft: 27,
								}}>
								<Text 
									style={{
										color: "#51514D",
										fontSize: 22,
									}}>
									{"CVV"}
								</Text>
							</View>
							<TextInput
								placeholder={"Código de segurança"}
								value={textInput4}
								onChangeText={onChangeTextInput4}
								secureTextEntry={true}
								style={{
									color: "#787575",
									fontSize: 18,
									backgroundColor: "#FFFEEF",
									borderRadius: 32,
									paddingVertical: 19,
									paddingHorizontal: 31,
								}}
							/>
						</View>
						<View 
							style={{
								paddingTop: 5,
								marginBottom: 40,
							}}>
							<View 
								style={{
									alignSelf: "flex-start",
									marginBottom: 16,
									marginLeft: 27,
								}}>
								<Text 
									style={{
										color: "#51514D",
										fontSize: 22,
									}}>
									{"CPF do titular"}
								</Text>
							</View>
							<TextInput
								placeholder={"Digite o CPF"}
								value={textInput5}
								onChangeText={onChangeTextInput5}
								keyboardType="numeric"
								style={{
									color: "#787575",
									fontSize: 18,
									backgroundColor: "#FFFEEF",
									borderRadius: 32,
									paddingVertical: 19,
									paddingHorizontal: 31,
								}}
							/>
						</View>
						<TouchableOpacity 
							onPress={async () => {
								try {
									const numero = textInput1.trim();
									const titular = textInput2.trim();
									const validade = textInput3.trim();
									const last4 = numero.slice(-4);
									const masked = numero.length >= 4 ? `•••• •••• •••• ${last4}` : numero;
									const usuarioRaw = await AsyncStorage.getItem('usuario');
									const usuarioObj = usuarioRaw ? JSON.parse(usuarioRaw) : null;
									const userEmail = usuarioObj ? usuarioObj.email : null;
									const newCard = {
										id: Date.now(),
										numero: masked,
										titular,
										validade,
										bandeira: 'Cartão',
									};
									const key = userEmail ? `cartoes_${userEmail}` : 'cartoes';
									const raw = await AsyncStorage.getItem(key);
									const lista = raw ? JSON.parse(raw) : [];
									lista.push(newCard);
									await AsyncStorage.setItem(key, JSON.stringify(lista));
									alert('Cartão adicionado com sucesso!');
									navigation.navigate('Carteira');
								} catch (err) {
									console.log('Erro ao salvar cartão', err);
									alert('Erro ao adicionar cartão.');
								}
							}}
							style={{
								alignItems: "center",
								backgroundColor: "#FFFEEF",
								borderRadius: 32,
								paddingVertical: 19,
								marginBottom: 20,
							}}>
							<Text 
								style={{
									color: "#000000",
									fontSize: 18,
									fontWeight: "bold",
								}}>
								{"Adicionar cartão"}
							</Text>
						</TouchableOpacity>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
