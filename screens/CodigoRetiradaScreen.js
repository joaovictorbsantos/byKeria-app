import React from "react";
import { SafeAreaView, View, ImageBackground, ScrollView, Image, TouchableOpacity, Text } from "react-native";

export default function CodigoRetiradaScreen({ navigation }) {
	return (
		<SafeAreaView 
			style={{
				flex: 1,
				backgroundColor: "#FFFFFF",
			}}>
			<ImageBackground 
				source={{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/5qys0zlf_expires_30_days.png"}} 
				resizeMode = {'stretch'}
				style={{
					flex: 1,
				}}
				>
				<ScrollView  
					style={{
						flex: 1,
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
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/fvox2vrq_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={{
									width: 70,
									height: 21,
								}}
							/>
						</TouchableOpacity>
					</View>
					<View>
						<View 
							style={{
								backgroundColor: "#000000A8",
								paddingTop: 10,
								paddingHorizontal: 16,
							}}>
							<TouchableOpacity 
								style={{
									alignItems: "center",
									backgroundColor: "#F1F130",
									borderRadius: 32,
									paddingVertical: 19,
									marginBottom: 874,
								}} 
								onPress={() => navigation.goBack()}>
								<Text 
									style={{
										color: "#787575",
										fontSize: 18,
									}}>
									{"Para onde voê vai ir hoje?"}
								</Text>
							</TouchableOpacity>
						</View>
					</View>
				</ScrollView>
				<View 
					style={{
						alignItems: "center",
						backgroundColor: "#F1F130C4",
						borderRadius: 30,
						paddingVertical: 11,
					}}>
					<View 
						style={{
							width: 69,
							height: 6,
							backgroundColor: "#FFFEEF",
							borderRadius: 100,
							marginBottom: 55,
						}}>
					</View>
					<View 
						style={{
							alignSelf: "stretch",
							marginHorizontal: 15,
						}}>
						<Text 
							style={{
								color: "#000000",
								fontSize: 20,
								fontWeight: "bold",
								marginBottom: 17,
								marginLeft: 51,
							}}>
							{"Posto 14 - Rua Sabrina Rodrigues"}
						</Text>
						<View 
							style={{
								alignItems: "center",
								marginBottom: 20,
							}}>
							<Text 
								style={{
									color: "#000000",
									fontSize: 20,
								}}>
								{"Bike escolhida"}
							</Text>
						</View>
						<View 
							style={{
								marginBottom: 23,
							}}>
							<View 
								style={{
									flexDirection: "row",
									justifyContent: "space-between",
									alignItems: "center",
									backgroundColor: "#F1EB41",
									borderRadius: 15,
									paddingLeft: 5,
									paddingRight: 27,
									shadowColor: "#00000040",
									shadowOpacity: 0.3,
									shadowOffset: {
									    width: 0,
									    height: 4
									},
									shadowRadius: 4,
									elevation: 4,
								}}>
								<View>
									<View 
										style={{
											alignSelf: "flex-start",
										}}>
										<Image
											source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/eq2do0ev_expires_30_days.png"}} 
											resizeMode = {"stretch"}
											style={{
												borderRadius: 15,
												width: 234,
												height: 544,
											}}
										/>
										<Text 
											style={{
												position: "absolute",
												bottom: 222,
												left: 16,
												color: "#000000",
											}}>
											{"Modelo:\nBicicleta Aro 29 Mtb Sense React Sport 2025 Freio Hidráulico 2x8 Velocidades"}
										</Text>
										<Text 
											style={{
												position: "absolute",
												bottom: 155,
												right: -73,
												color: "#000000",
												fontSize: 24,
												textAlign: "center",
												width: 219,
											}}>
											{"Código de retirada:\n889514"}
										</Text>
										<Text 
											style={{
												position: "absolute",
												bottom: 97,
												left: 27,
												color: "#000000",
												fontSize: 16,
												textAlign: "center",
												width: 339,
											}}>
											{"Vá até o posto escolhido e adicione o código de retirada para tirar sua bike. "}
										</Text>
										<Text 
											style={{
												position: "absolute",
												bottom: 23,
												left: 55,
												color: "#FF5F00",
												fontSize: 12,
												textAlign: "center",
												width: 285,
											}}>
											{"Atenção:\nO código de retirada é gerado na hora, e portanto, único. Não tente usá-lo em outra ocasião ou em uma bike diferente."}
										</Text>
									</View>
									<ImageBackground 
										source={{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/1ridz4un_expires_30_days.png"}} 
										resizeMode = {'stretch'}
										imageStyle={{borderRadius: 15,}}
										style={{
											position: "absolute",
											top: 0,
											bottom: 0,
											right: 0,
											left: 0,
										}}
									/>
								</View>
							</View>
						</View>
						<TouchableOpacity 
							onPress={() => navigation.navigate('Home')}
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
								{"Confirmar"}
							</Text>
						</TouchableOpacity>
					</View>
				</View>
			</ImageBackground>
		</SafeAreaView>
	);
}
